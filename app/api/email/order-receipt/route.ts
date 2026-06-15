import db from "@/lib/db";
import {
  sendOrderReceiptEmail,
} from "@/lib/email";

export async function POST(
  request: Request
) {
  try {
    const body =
      await request.json();

    const order = db
      .prepare(`
        SELECT *
        FROM orders
        WHERE id = ?
      `)
      .get(
        body.orderId
      ) as any;

    if (!order) {
      return Response.json(
        {
          success: false,
        },
        {
          status: 404,
        }
      );
    }

    await sendOrderReceiptEmail(
      order.customerEmail,
      order.id,
      order.total
    );

    return Response.json({
      success: true,
    });
  } catch {
    return Response.json(
      {
        success: false,
      },
      {
        status: 500,
      }
    );
  }
}