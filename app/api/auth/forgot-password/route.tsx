import db from "@/lib/db";
import bcrypt from "bcryptjs";

function generatePassword() {
  return Math.random()
    .toString(36)
    .slice(-10);
}

export async function POST(
  request: Request
) {
  try {
    const body =
      await request.json();

    const email =
      String(
        body.email || ""
      ).trim();

    if (!email) {
      return Response.json(
        {
          success: false,
          message:
            "Email required",
        },
        {
          status: 400,
        }
      );
    }

    const member = db
      .prepare(
        `
        SELECT *
        FROM members
        WHERE email = ?
      `
      )
      .get(email) as any;

    if (!member) {
      return Response.json(
        {
          success: false,
          message:
            "Member not found",
        },
        {
          status: 404,
        }
      );
    }

    const newPassword =
      generatePassword();

    const hashedPassword =
      bcrypt.hashSync(
        newPassword,
        10
      );

    db.prepare(
      `
      UPDATE members
      SET password = ?
      WHERE id = ?
    `
    ).run(
      hashedPassword,
      member.id
    );

    return Response.json({
      success: true,
      message:
        `Temporary password: ${newPassword}`,
    });
  } catch (error) {
    console.error(error);

    return Response.json(
      {
        success: false,
        message:
          "Internal Server Error",
      },
      {
        status: 500,
      }
    );
  }
}