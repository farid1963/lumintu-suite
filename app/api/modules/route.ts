import db from "@/lib/db";

export async function GET() {
  try {
    const modules = db
      .prepare(`
        SELECT *
        FROM modules
        ORDER BY name ASC
      `)
      .all();

    return Response.json({
      success: true,
      modules,
    });
  } catch (error) {
    console.error(error);

    return Response.json(
      {
        success: false,
        modules: [],
      },
      {
        status: 500,
      }
    );
  }
}

export async function POST(
  request: Request
) {
  try {
    const body =
      await request.json();

    const moduleData = db
      .prepare(`
        SELECT *
        FROM modules
        WHERE id = ?
      `)
      .get(body.id) as
      | {
          enabled: number;
        }
      | undefined;

    if (!moduleData) {
      return Response.json(
        {
          success: false,
          message:
            "Module not found",
        },
        {
          status: 404,
        }
      );
    }

    const nextValue =
      moduleData.enabled === 1
        ? 0
        : 1;

    db.prepare(`
      UPDATE modules
      SET enabled = ?
      WHERE id = ?
    `).run(
      nextValue,
      body.id
    );

    return Response.json({
      success: true,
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