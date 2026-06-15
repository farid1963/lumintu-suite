import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import db from "@/lib/db";
import { updateOrderStatus } from "@/lib/order-service";
import { sendLicenseEmail } from "@/lib/email-service";

export async function POST(
  request: NextRequest
) {
  try {
    const body =
      await request.json();

    const {
      order_id,
      status_code,
      gross_amount,
      signature_key,
      transaction_status,
      payment_type,
      transaction_id,
    } = body;

    const serverKey =
      process.env
        .MIDTRANS_SERVER_KEY;

    if (!serverKey) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Missing MIDTRANS_SERVER_KEY",
        },
        {
          status: 500,
        }
      );
    }

    const expectedSignature =
      crypto
        .createHash("sha512")
        .update(
          order_id +
            status_code +
            gross_amount +
            serverKey
        )
        .digest("hex");

    if (
      expectedSignature !==
      signature_key
    ) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Invalid signature",
        },
        {
          status: 403,
        }
      );
    }

    const orderNumber =
      Number(
        order_id
          .split("-")[1]
      );

    const order = db
      .prepare(
        `
        SELECT *
        FROM orders
        WHERE id = ?
      `
      )
      .get(orderNumber);

    if (!order) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Order not found",
        },
        {
          status: 404,
        }
      );
    }

    /*
     * PAYMENT SUCCESS
     */

    if (
      transaction_status ===
        "settlement" ||
      transaction_status ===
        "capture"
    ) {
      updateOrderStatus(
        orderNumber,
        "paid"
      );

      db.prepare(
        `
        UPDATE orders
        SET
          status = ?,
          midtransTransactionId = ?,
          paymentType = ?
        WHERE id = ?
      `
      ).run(
        "paid",
        transaction_id,
        payment_type,
        orderNumber
      );

      /*
       * SEND LICENSE EMAIL
       */

      const licenses = db
        .prepare(
          `
          SELECT
            lk.licenseKey,

            p.title
              AS productTitle,

            m.email,
            m.name

          FROM license_keys lk

          JOIN products p
            ON p.id =
              lk.productId

          JOIN members m
            ON m.id =
              lk.memberId

          WHERE lk.orderId = ?
        `
        )
        .all(
          orderNumber
        ) as any[];

      for (const item of licenses) {
        try {
          await sendLicenseEmail({
            email:
              item.email,
            name:
              item.name,
            productName:
              item.productTitle,
            licenseKey:
              item.licenseKey,
          });

          console.log(
            "EMAIL SENT:",
            item.email
          );
        } catch (error) {
          console.error(
            "EMAIL ERROR:",
            error
          );
        }
      }

      console.log(
        "PAYMENT SUCCESS:",
        orderNumber
      );
    }

    /*
     * EXPIRED
     */

    else if (
      transaction_status ===
      "expire"
    ) {
      updateOrderStatus(
        orderNumber,
        "expired"
      );
    }

    /*
     * CANCELLED
     */

    else if (
      transaction_status ===
        "cancel" ||
      transaction_status ===
        "deny"
    ) {
      updateOrderStatus(
        orderNumber,
        "cancelled"
      );
    }

    console.log(
      "MIDTRANS WEBHOOK:",
      {
        order_id,
        transaction_status,
        payment_type,
      }
    );

    return NextResponse.json({
      success: true,
    });
  } catch (error) {
    console.error(
      "WEBHOOK ERROR:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        message:
          "Webhook failed",
      },
      {
        status: 500,
      }
    );
  }
}