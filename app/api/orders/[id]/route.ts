import { NextRequest } from "next/server";
import db from "@/lib/db";

type RouteContext = {
  params: Promise<{
    id: string;
  }>;
};

export async function GET(
  request: NextRequest,
  context: RouteContext
) {
  try {
    const { id } =
      await context.params;

    const orderId =
      Number(id);

    const order = db
      .prepare(
        `
        SELECT *
        FROM orders
        WHERE id = ?
      `
      )
      .get(orderId);

    if (!order) {
      return Response.json(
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

    const items = db
      .prepare(
        `
        SELECT *
        FROM order_items
        WHERE orderId = ?
      `
      )
      .all(orderId);

    return Response.json({
      success: true,
      order: {
        ...order,
        items,
      },
    });
  } catch (error) {
    console.error(error);

    return Response.json(
      {
        success: false,
        message:
          "Failed load order",
      },
      {
        status: 500,
      }
    );
  }
}

export async function PUT(
  request: NextRequest,
  context: RouteContext
) {
  try {
    const { id } =
      await context.params;

    const orderId =
      Number(id);

    const body =
      await request.json();

    db.prepare(
      `
      UPDATE orders
      SET
        status = ?
      WHERE id = ?
    `
    ).run(
      body.status,
      orderId
    );

    return Response.json({
      success: true,
    });
  } catch (error) {
    console.error(error);

    return Response.json(
      {
        success: false,
        message:
          "Failed update order",
      },
      {
        status: 500,
      }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  context: RouteContext
) {
  try {
    const { id } =
      await context.params;

    const orderId =
      Number(id);

    db.prepare(
      `
      DELETE FROM orders
      WHERE id = ?
    `
    ).run(orderId);

    return Response.json({
      success: true,
    });
  } catch (error) {
    console.error(error);

    return Response.json(
      {
        success: false,
        message:
          "Failed delete order",
      },
      {
        status: 500,
      }
    );
  }
}