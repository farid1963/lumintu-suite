import db from "@/lib/db";

export async function POST(
  request: Request
) {
  try {
    const body =
      await request.json();

    const license = db
      .prepare(`
        SELECT *
        FROM license_keys
        WHERE memberId = ?
        AND productId = ?
        AND status = 'active'
        LIMIT 1
      `)
      .get(
        body.memberId,
        body.productId
      );

    return Response.json({
      success: true,
      valid:
        !!license,
      license,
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