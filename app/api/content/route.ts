import db from "@/lib/db";

function slugify(
  text: string
) {
  return text
    .toLowerCase()
    .trim()
    .replaceAll(" ", "-")
    .replace(
      /[^a-z0-9-]/g,
      ""
    );
}

export async function GET() {
  try {
    const pages = db
      .prepare(`
        SELECT *
        FROM content_pages
        ORDER BY id DESC
      `)
      .all();

    return Response.json({
      success: true,
      pages,
    });
  } catch (error) {
    console.error(error);

    return Response.json(
      {
        success: false,
        pages: [],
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

    const slug =
      slugify(body.title);

    db.prepare(`
      INSERT INTO content_pages (
        title,
        slug,
        status
      )
      VALUES (?, ?, 'draft')
    `).run(
      body.title,
      slug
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

export async function DELETE(
  request: Request
) {
  try {
    const id =
      new URL(
        request.url
      ).searchParams.get(
        "id"
      );

    db.prepare(`
      DELETE FROM content_pages
      WHERE id = ?
    `).run(id);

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