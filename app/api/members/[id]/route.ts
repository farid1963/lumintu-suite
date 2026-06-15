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

    const memberId =
      Number(id);

    const member = db
      .prepare(`
        SELECT *
        FROM members
        WHERE id = ?
      `)
      .get(memberId);

    if (!member) {
      return Response.json(
        {
          success: false,
          message: "Member not found",
        },
        {
          status: 404,
        }
      );
    }

    const products = db
      .prepare(`
        SELECT
          mp.id,
          mp.orderId,
          p.id as productId,
          p.title,
          p.thumbnail
        FROM member_products mp
        INNER JOIN products p
          ON p.id = mp.productId
        WHERE mp.memberId = ?
      `)
      .all(memberId);

    return Response.json({
      success: true,
      member: {
        ...member,
        products,
      },
    });
  } catch (error) {
    console.error(error);

    return Response.json(
      {
        success: false,
        message: "Failed load member",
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

    const memberId =
      Number(id);

    const body =
      await request.json();

    db.prepare(`
      UPDATE members
      SET
        name = ?,
        email = ?,
        role = ?
      WHERE id = ?
    `).run(
      body.name,
      body.email,
      body.role,
      memberId
    );

    return Response.json({
      success: true,
    });
  } catch (error) {
    console.error(error);

    return Response.json(
      {
        success: false,
        message: "Failed update member",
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

    db.prepare(`
      DELETE FROM members
      WHERE id = ?
    `).run(Number(id));

    return Response.json({
      success: true,
    });
  } catch (error) {
    console.error(error);

    return Response.json(
      {
        success: false,
        message: "Failed delete member",
      },
      {
        status: 500,
      }
    );
  }
}