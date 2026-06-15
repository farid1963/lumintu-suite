import db from "@/lib/db";

export async function GET() {
  try {
    const logs = db
      .prepare(`
        SELECT
          al.*,
          m.name,
          m.email
        FROM audit_logs al
        LEFT JOIN members m
          ON m.id = al.userId
        ORDER BY al.id DESC
        LIMIT 500
      `)
      .all();

    return Response.json({
      success: true,
      logs,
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