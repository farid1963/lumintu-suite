import db from "@/lib/db";
import {
  sendLicenseEmail,
} from "@/lib/email";

export async function POST(
  request: Request
) {
  try {
    const body =
      await request.json();

    const license = db
      .prepare(`
        SELECT
          lk.*,
          m.email

        FROM license_keys lk

        INNER JOIN members m
          ON m.id =
          lk.memberId

        WHERE lk.id = ?
      `)
      .get(
        body.licenseId
      ) as any;

    if (!license) {
      return Response.json(
        {
          success: false,
        },
        {
          status: 404,
        }
      );
    }

    await sendLicenseEmail(
      license.email,
      license.licenseKey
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