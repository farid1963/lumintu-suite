import db from "@/lib/db";

export async function GET() {
  try {
    const vendors = db
      .prepare(`
        SELECT
          id,
          name,
          email
        FROM members
        WHERE role='vendor'
      `)
      .all();

    return Response.json({
      success: true,
      vendors,
    });
  } catch {
    return Response.json(
      { success: false },
      { status: 500 }
    );
  }
}