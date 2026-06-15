import db from "@/lib/db";

export async function POST(
  request: Request
) {
  try {
    const body =
      await request.json();

    db.prepare(`
      INSERT INTO affiliate_clicks (
        affiliateId,
        productId,
        refCode,
        ipAddress,
        userAgent
      )
      VALUES (?, ?, ?, ?, ?)
    `).run(
      body.affiliateId,
      body.productId || null,
      body.refCode || "",
      body.ipAddress || "",
      body.userAgent || ""
    );

    db.prepare(`
      UPDATE affiliates
      SET totalClicks =
      totalClicks + 1
      WHERE id = ?
    `).run(
      body.affiliateId
    );

    return Response.json({
      success: true,
    });
  } catch (error) {
    console.error(error);

    return Response.json(
      { success: false },
      { status: 500 }
    );
  }
}