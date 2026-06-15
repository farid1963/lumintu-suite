import db from "@/lib/db";

export async function GET() {
  try {
    const activity = db
      .prepare(`
        SELECT
          action,
          entity,
          description,
          createdAt
        FROM audit_logs
        ORDER BY id DESC
        LIMIT 50
      `)
      .all();

    return Response.json({
      success: true,
      activity,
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