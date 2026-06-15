import db from "@/lib/db";

export async function GET() {
  try {
    const vendors = db
      .prepare(`
        SELECT
          m.id,
          m.name,
          m.email,
          m.createdAt,

          COUNT(p.id) as totalProducts

        FROM members m

        LEFT JOIN products p
          ON p.vendorId = m.id

        WHERE m.role = 'vendor'

        GROUP BY m.id

        ORDER BY m.id DESC
      `)
      .all();

    return Response.json({
      success: true,
      vendors,
    });
  } catch (error) {
    console.error(error);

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

    const result = db
      .prepare(`
        INSERT INTO members (
          name,
          email,
          password,
          role
        )
        VALUES (?, ?, ?, ?)
      `)
      .run(
        body.name,
        body.email,
        body.password,
        "vendor"
      );

    return Response.json({
      success: true,
      id: result.lastInsertRowid,
    });
  } catch (error) {
    console.error(error);

    return Response.json(
      { success: false },
      { status: 500 }
    );
  }
}