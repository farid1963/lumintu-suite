import db from "@/lib/db";

export async function GET() {
  try {
    const rows = db
      .prepare(`
        SELECT *
        FROM affiliate_sales
        ORDER BY id DESC
      `)
      .all();

    return Response.json({
      success: true,
      withdraws: rows,
    });
  } catch {
    return Response.json(
      { success: false },
      { status: 500 }
    );
  }
}