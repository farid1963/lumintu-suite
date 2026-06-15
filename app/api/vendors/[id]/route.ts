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

    const vendorId =
      Number(id);

    const vendor = db
      .prepare(`
        SELECT *
        FROM members
        WHERE id = ?
      `)
      .get(vendorId);

    const products = db
      .prepare(`
        SELECT *
        FROM products
        WHERE vendorId = ?
        ORDER BY id DESC
      `)
      .all(vendorId);

    return Response.json({
      success: true,
      vendor,
      products,
    });
  } catch (error) {
    console.error(error);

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