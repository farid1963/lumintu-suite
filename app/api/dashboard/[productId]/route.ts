import db from "@/lib/db";

export async function GET() {
  try {
    const totalProducts =
      Number(
        (
          db
            .prepare(
              `
            SELECT COUNT(*) as total
            FROM products
          `
            )
            .get() as any
        ).total
      );

    const totalOrders =
      Number(
        (
          db
            .prepare(
              `
            SELECT COUNT(*) as total
            FROM orders
          `
            )
            .get() as any
        ).total
      );

    const totalMembers =
      Number(
        (
          db
            .prepare(
              `
            SELECT COUNT(*) as total
            FROM members
          `
            )
            .get() as any
        ).total
      );

    const totalDownloads =
      Number(
        (
          db
            .prepare(
              `
            SELECT SUM(downloadCount) as total
            FROM downloads
          `
            )
            .get() as any
        ).total || 0
      );

    const totalAffiliates =
      Number(
        (
          db
            .prepare(
              `
            SELECT COUNT(*) as total
            FROM affiliates
          `
            )
            .get() as any
        ).total
      );

    const revenue =
      Number(
        (
          db
            .prepare(
              `
            SELECT SUM(total) as total
            FROM orders
            WHERE status = 'paid'
          `
            )
            .get() as any
        ).total || 0
      );

    const affiliateEarnings =
      Number(
        (
          db
            .prepare(
              `
            SELECT SUM(commissionAmount) as total
            FROM affiliate_sales
          `
            )
            .get() as any
        ).total || 0
      );

    const recentOrders = db
      .prepare(
        `
        SELECT *
        FROM orders
        ORDER BY id DESC
        LIMIT 5
      `
      )
      .all();

    const topProducts = db
      .prepare(
        `
        SELECT
          products.id,
          products.title,

          COUNT(order_items.id)
          as totalSales

        FROM products

        LEFT JOIN order_items
        ON order_items.productId =
        products.id

        GROUP BY products.id

        ORDER BY totalSales DESC

        LIMIT 5
      `
      )
      .all();

    return Response.json({
      totalProducts,
      totalOrders,
      totalMembers,
      totalDownloads,
      totalAffiliates,

      revenue,
      affiliateEarnings,

      recentOrders,
      topProducts,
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