import db from "@/lib/db";

export async function GET() {
  try {
    const users = db
      .prepare(
        `
        SELECT *
        FROM members
        ORDER BY id DESC
      `
      )
      .all();

    return Response.json({
      success: true,
      users,
    });
  } catch (error) {
    console.error(error);

    return Response.json(
      {
        success: false,
        users: [],
      },
      {
        status: 500,
      }
    );
  }
}