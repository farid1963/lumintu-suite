import db from "@/lib/db";
import crypto from "crypto";

function generateLicense() {
  return (
    "LUM-" +
    crypto
      .randomBytes(12)
      .toString("hex")
      .toUpperCase()
  );
}

export async function POST(
  request: Request
) {
  try {
    const body =
      await request.json();

    const orderId =
      Number(
        body.orderId
      );

    const memberId =
      Number(
        body.memberId
      );

    const items = db
      .prepare(`
        SELECT *
        FROM order_items
        WHERE orderId = ?
      `)
      .all(orderId) as any[];

    const grantStmt =
      db.prepare(`
        INSERT INTO member_products (
          memberId,
          productId,
          orderId
        )
        VALUES (?, ?, ?)
      `);

    const licenseStmt =
      db.prepare(`
        INSERT INTO license_keys (
          productId,
          memberId,
          orderId,
          licenseKey,
          status
        )
        VALUES (
          ?, ?, ?, ?, ?
        )
      `);

    for (const item of items) {
      grantStmt.run(
        memberId,
        item.productId,
        orderId
      );

      licenseStmt.run(
        item.productId,
        memberId,
        orderId,
        generateLicense(),
        "active"
      );
    }

    db.prepare(`
      UPDATE orders
      SET status = 'completed'
      WHERE id = ?
    `).run(orderId);

    return Response.json({
      success: true,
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