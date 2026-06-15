import db from "@/lib/db";

export async function GET() {
  try {
    const totalProducts =
      db.prepare(`
        SELECT COUNT(*) total
        FROM products
      `).get() as any;

    const totalOrders =
      db.prepare(`
        SELECT COUNT(*) total
        FROM orders
      `).get() as any;

    const totalMembers =
      db.prepare(`
        SELECT COUNT(*) total
        FROM members
      `).get() as any;

    const revenue =
      db.prepare(`
        SELECT
        COALESCE(
          SUM(total),
          0
        ) revenue
        FROM orders
        WHERE status IN (
          'paid',
          'completed'
        )
      `).get() as any;

    return Response.json({
      success: true,

      analytics: {
        totalProducts:
          totalProducts.total,

        totalOrders:
          totalOrders.total,

        totalMembers:
          totalMembers.total,

        revenue:
          revenue.revenue,
      },
    });
  } catch {
    return Response.json(
      { success: false },
      { status: 500 }
    );
  }
}