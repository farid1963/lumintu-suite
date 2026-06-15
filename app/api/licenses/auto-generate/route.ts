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

    const licenseKey =
      generateLicense();

    const result = db
      .prepare(`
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
      `)
      .run(
        body.productId,
        body.memberId,
        body.orderId,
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