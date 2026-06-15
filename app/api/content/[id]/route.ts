import db from "@/lib/db";

export async function GET(
  request: Request,
  {
    params,
  }: {
    params: Promise<{
      id: string;
    }>;
  }
) {
  try {
    const { id } =
      await params;

    const page = db
      .prepare(`
        SELECT *
        FROM content_pages
        WHERE id = ?
      `)
      .get(id);

    return Response.json({
      success: true,
      page,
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

export async function PUT(
  request: Request,
  {
    params,
  }: {
    params: Promise<{
      id: string;
    }>;
  }
) {
  try {
    const { id } =
      await params;

    const body =
      await request.json();

    db.prepare(`
      UPDATE content_pages
      SET
        title = ?,
        slug = ?,
        content = ?,
        seoTitle = ?,
        seoDescription = ?,
        status = ?
      WHERE id = ?
    `).run(
      body.title,
      body.slug,
      body.content,
      body.seoTitle,
      body.seoDescription,
      body.status,
      id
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