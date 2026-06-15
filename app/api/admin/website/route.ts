import db from "@/lib/db";

export async function GET() {
  try {
    const sections = db
      .prepare(`
        SELECT *
        FROM website_sections
        ORDER BY id ASC
      `)
      .all();

    return Response.json({
      success: true,
      sections,
    });
  } catch (error) {
    console.error(error);

    return Response.json(
      {
        success: false,
        sections: [],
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

    db.prepare(`
      UPDATE website_sections
      SET sectionValue = ?
      WHERE sectionKey = 'hero'
    `).run(
      JSON.stringify(
        body.hero
      )
    );

    db.prepare(`
      UPDATE website_sections
      SET sectionValue = ?
      WHERE sectionKey = 'footer'
    `).run(
      JSON.stringify(
        body.footer
      )
    );

    db.prepare(`
      UPDATE website_sections
      SET sectionValue = ?
      WHERE sectionKey = 'seo'
    `).run(
      JSON.stringify(
        body.seo
      )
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