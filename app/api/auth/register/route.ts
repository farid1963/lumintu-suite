import db from "@/lib/db";
import {
  hashPassword,
} from "@/lib/auth";

export async function POST(
  request: Request
) {
  try {
    const body =
      await request.json();

    const exists = db
      .prepare(`
        SELECT id
        FROM members
        WHERE email = ?
      `)
      .get(
        body.email
      );

    if (exists) {
      return Response.json(
        {
          success: false,
          message:
            "Email already used",
        },
        {
          status: 400,
        }
      );
    }

    const password =
      await hashPassword(
        body.password
      );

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
        password,
        "customer"
      );

    return Response.json({
      success: true,
      memberId:
        result.lastInsertRowid,
    });
  } catch {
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