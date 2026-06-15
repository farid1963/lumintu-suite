import db from "@/lib/db";

export async function GET() {
  try {
    const settings = db
      .prepare(`
        SELECT *
        FROM settings
        ORDER BY settingKey
      `)
      .all();

    return Response.json({
      success: true,
      settings,
    });
  } catch {
    return Response.json(
      { success: false },
      { status: 500 }
    );
  }
}

export async function POST(
  request: Request
) {
  try {
    const body =
      await request.json();

    const stmt =
      db.prepare(`
        INSERT INTO settings (
          settingKey,
          settingValue
        )
        VALUES (?, ?)
        ON CONFLICT(settingKey)
        DO UPDATE SET
        settingValue =
        excluded.settingValue
      `);

    Object.entries(body).forEach(
      ([key, value]) => {
        stmt.run(
          key,
          String(value)
        );
      }
    );

    return Response.json({
      success: true,
    });
  } catch {
    return Response.json(
      { success: false },
      { status: 500 }
    );
  }
}