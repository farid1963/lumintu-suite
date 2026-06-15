import db from "@/lib/db";

export async function GET() {
  try {
    const members = db
      .prepare(`
        SELECT *
        FROM members
        ORDER BY id DESC
      `)
      .all();

    return Response.json({
      success: true,
      members,
    });
  } catch (error) {
    console.error(error);

    return Response.json(
      {
        success: false,
        message: "Failed load members",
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

    const {
      name,
      email,
      password,
      role,
    } = body;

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
        name,
        email,
        password,
        role || "customer"
      );

    return Response.json({
      success: true,
      id: result.lastInsertRowid,
    });
  } catch (error) {
    console.error(error);

    return Response.json(
      {
        success: false,
        message: "Failed create member",
      },
      {
        status: 500,
      }
    );
  }
}