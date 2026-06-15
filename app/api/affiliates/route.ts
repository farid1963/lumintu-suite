import db from "@/lib/db";
import crypto from "crypto";

function generateCode() {
  return (
    "AFF-" +
    crypto
      .randomBytes(4)
      .toString("hex")
      .toUpperCase()
  );
}

export async function GET() {
  try {
    const affiliates = db
      .prepare(`
        SELECT
          a.*,

          m.name,
          m.email

        FROM affiliates a

        INNER JOIN members m
          ON m.id = a.memberId

        ORDER BY a.id DESC
      `)
      .all();

    return Response.json({
      success: true,
      affiliates,
    });
  } catch (error) {
    console.error(error);

    return Response.json(
      { success: false },
      { status: 500 }
    );
  }
}

export async function POST(
  request: Request
) {
  try {
    const body =
      await request.json();

    const code =
      generateCode();

    const result = db
      .prepare(`
        INSERT INTO affiliates (
          memberId,
          code,
          commissionRate,
          status
        )
        VALUES (?, ?, ?, ?)
      `)
      .run(
        body.memberId,
        code,
        body.commissionRate ||
          30,
        "active"
      );

    return Response.json({
      success: true,
      id: result.lastInsertRowid,
      code,
    });
  } catch (error) {
    console.error(error);

    return Response.json(
      { success: false },
      { status: 500 }
    );
  }
}