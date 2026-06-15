import db from "@/lib/db";

type LicenseRecord = {
  id: number;
  productId: number;
  memberId: number;
  licenseKey: string;
  status: string;
  productTitle?: string;
};

export async function POST(
  request: Request
) {
  try {
    const body =
      await request.json();

    const license = db
      .prepare(
        `
        SELECT
          lk.*,
          p.title as productTitle
        FROM license_keys lk
        LEFT JOIN products p
          ON p.id = lk.productId
        WHERE lk.licenseKey = ?
      `
      )
      .get(
        body.licenseKey
      ) as LicenseRecord | undefined;

    if (!license) {
      return Response.json({
        success: false,
        valid: false,
      });
    }

    return Response.json({
      success: true,
      valid:
        license.status ===
        "active",
      license,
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