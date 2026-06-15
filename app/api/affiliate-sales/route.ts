import db from "@/lib/db";

export async function GET() {
  try {
    const sales = db
      .prepare(
        `
        SELECT
          affiliate_sales.*,

          affiliates.code as affiliateCode,

          members.name as memberName

        FROM affiliate_sales

        LEFT JOIN affiliates
          ON affiliates.id =
          affiliate_sales.affiliateId

        LEFT JOIN members
          ON members.id =
          affiliate_sales.memberId

        ORDER BY affiliate_sales.id DESC
      `
      )
      .all();

    return Response.json({
      success: true,
      sales,
    });
  } catch (error) {
    console.error(error);

    return Response.json(
      {
        success: false,
        sales: [],
      },
      {
        status: 500,
      }
    );
  }
}