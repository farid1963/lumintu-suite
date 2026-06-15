import db from "@/lib/db";
import {
  generateToken,
  verifyPassword,
} from "@/lib/auth";

export async function POST(
  request: Request
) {
  try {
    const body =
      await request.json();

    const member = db
      .prepare(`
        SELECT *
        FROM members
        WHERE email = ?
      `)
      .get(
        body.email
      ) as any;

    if (!member) {
      return Response.json(
        {
          success: false,
          message:
            "Invalid credentials",
        },
        {
          status: 401,
        }
      );
    }

    const valid =
      await verifyPassword(
        body.password,
        member.password
      );

    if (!valid) {
      return Response.json(
        {
          success: false,
          message:
            "Invalid credentials",
        },
        {
          status: 401,
        }
      );
    }

    const token =
      generateToken({
        id: member.id,
        email:
          member.email,
        role:
          member.role,
      });

    return Response.json({
      success: true,
      token,
      user: {
        id: member.id,
        name:
          member.name,
        email:
          member.email,
        role:
          member.role,
      },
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