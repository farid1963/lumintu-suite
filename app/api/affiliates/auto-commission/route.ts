import db from "@/lib/db";

export async function POST(
  request: Request
) {
  try {
    const body =
      await request.json();

    const affiliate =
      db.prepare(`
        SELECT *
        FROM affiliates
        WHERE id = ?
      `)
      .get(
        body.affiliateId
      ) as any;

    if (!affiliate) {
      return Response.json({
        success: false,
      });
    }

    const commission =
      Number(
        body.saleAmount
      ) *
      (affiliate.commissionRate /
        100);

    db.prepare(`
      INSERT INTO affiliate_sales (
        affiliateId,
        memberId,
        orderId,
        productId,
        saleAmount,
        commissionAmount,
        status
      )
      VALUES (
        ?, ?, ?, ?, ?, ?, ?
      )
    `).run(
      body.affiliateId,
      body.memberId,
      body.orderId,
      body.productId,
      body.saleAmount,
      commission,
      "approved"
    );

    db.prepare(`
      UPDATE affiliates
      SET
        totalSales =
          totalSales + 1,

        totalEarnings =
          totalEarnings + ?

      WHERE id = ?
    `).run(
      commission,
      body.affiliateId
    );

    return Response.json({
      success: true,
      commission,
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