import db from "@/lib/db";

export async function GET() {
  try {
    const orders = db
      .prepare(
        `
        SELECT *
        FROM orders
        ORDER BY id DESC
      `
      )
      .all();

    return Response.json({
      success: true,
      orders,
    });
  } catch (error) {
    console.error(error);

    return Response.json(
      {
        success: false,
        message:
          "Failed load orders",
      },
      {
        status: 500,
      }
    );
  }
}

export async function POST(
  request: Request
) {
  try {
    const body =
      await request.json();

    const {
      customerName,
      customerEmail,

      total,

      status,

      paymentType,

      items,
    } = body;

    if (
      !customerName ||
      !customerEmail
    ) {
      return Response.json(
        {
          success: false,
          message:
            "Customer data required",
        },
        {
          status: 400,
        }
      );
    }

    const orderResult = db
      .prepare(
        `
        INSERT INTO orders (
          customerName,
          customerEmail,
          total,
          status,
          paymentType
        )
        VALUES (?, ?, ?, ?, ?)
      `
      )
      .run(
        customerName,
        customerEmail,
        Number(total) || 0,
        status ||
          "pending",
        paymentType ||
          ""
      );

    const orderId =
      Number(
        orderResult.lastInsertRowid
      );

    if (
      Array.isArray(items)
    ) {
      const stmt =
        db.prepare(`
          INSERT INTO order_items (
            orderId,
            productId,
            productTitle,
            price
          )
          VALUES (?, ?, ?, ?)
        `);

      for (const item of items) {
        stmt.run(
          orderId,
          item.productId,
          item.productTitle,
          item.price
        );
      }
    }

    return Response.json({
      success: true,
      orderId,
    });
  } catch (error) {
    console.error(error);

    return Response.json(
      {
        success: false,
        message:
          "Failed create order",
      },
      {
        status: 500,
      }
    );
  }
}