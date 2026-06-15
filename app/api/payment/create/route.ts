import { NextRequest, NextResponse } from "next/server";
import midtransClient from "midtrans-client";

export const dynamic = "force-dynamic";

const snap = new midtransClient.Snap({
  isProduction:
    process.env.MIDTRANS_IS_PRODUCTION === "true",

  serverKey:
    process.env.MIDTRANS_SERVER_KEY ?? "",

  clientKey:
    process.env.MIDTRANS_CLIENT_KEY ?? "",
});

export async function POST(
  request: NextRequest
) {
  try {
    const body =
      await request.json();

    const {
      orderId,
      customerName,
      customerEmail,
      total,
    } = body;

    if (
      !orderId ||
      !customerName ||
      !customerEmail ||
      !total
    ) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Invalid checkout data",
        },
        {
          status: 400,
        }
      );
    }

    const transaction =
      await snap.createTransaction({
        transaction_details: {
          order_id: String(orderId),
          gross_amount:
            Number(total),
        },
        customer_details: {
          first_name:
            String(customerName),
          email:
            String(customerEmail),
        },
      });

    return NextResponse.json({
      success: true,
      token:
        transaction.token,
      redirect_url:
        transaction.redirect_url,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message:
          "Failed create transaction",
      },
      {
        status: 500,
      }
    );
  }
}