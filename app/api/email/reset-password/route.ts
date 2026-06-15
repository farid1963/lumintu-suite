import db from "@/lib/db";
import crypto from "crypto";

import {
  sendResetEmail,
} from "@/lib/email";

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
      return Response.json({
        success: true,
      });
    }

    const token =
      crypto
        .randomBytes(32)
        .toString("hex");

    db.prepare(`
      INSERT INTO password_resets (
        memberId,
        token
      )
      VALUES (?, ?)
    `).run(
      member.id,
      token
    );

    const resetUrl =
      `${process.env.APP_URL}/reset-password/${token}`;

    await sendResetEmail(
      member.email,
      resetUrl
    );

    return Response.json({
      success: true,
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