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
    const categories = db
      .prepare(`
        SELECT *
        FROM categories
        ORDER BY id DESC
      `)
      .all();

    return Response.json({
      success: true,
      categories,
    });
  } catch (error) {
    console.error(error);

    return Response.json(
      {
        success: false,
        categories: [],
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
      slugify(body.name);

    db.prepare(`
      INSERT INTO categories (
        name,
        slug
      )
      VALUES (?, ?)
    `).run(
      body.name,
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
      DELETE FROM categories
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