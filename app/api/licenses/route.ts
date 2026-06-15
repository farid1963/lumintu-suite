import db from "@/lib/db";
import crypto from "crypto";

function generateLicenseKey() {
  const part1 =
    crypto.randomBytes(4)
      .toString("hex")
      .toUpperCase();

  const part2 =
    crypto.randomBytes(4)
      .toString("hex")
      .toUpperCase();

  const part3 =
    crypto.randomBytes(4)
      .toString("hex")
      .toUpperCase();

  return `LUM-${part1}-${part2}-${part3}`;
}

export async function GET() {
  try {
    const licenses = db
      .prepare(`
        SELECT
          lk.*,

          p.title as productTitle,

          m.name as memberName,
          m.email as memberEmail

        FROM license_keys lk

        LEFT JOIN products p
          ON p.id = lk.productId

        LEFT JOIN members m
          ON m.id = lk.memberId

        ORDER BY lk.id DESC
      `)
      .all();

    return Response.json({
      success: true,
      licenses,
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

export async function POST(
  request: Request
) {
  try {
    const body =
      await request.json();

    const {
      productId,
      memberId,
      orderId,
    } = body;

    const licenseKey =
      generateLicenseKey();

    const result = db
      .prepare(`
        INSERT INTO license_keys (
          productId,
          memberId,
          orderId,
          licenseKey,
          status
        )
        VALUES (?, ?, ?, ?, ?)
      `)
      .run(
        productId,
        memberId || null,
        orderId || null,
        licenseKey,
        "active"
      );

    return Response.json({
      success: true,
      id: result.lastInsertRowid,
      licenseKey,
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