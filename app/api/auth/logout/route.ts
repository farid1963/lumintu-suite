import {
  cookies,
} from "next/headers";

import {
  createAuditLog,
} from "@/lib/audit";

import {
  getSession,
} from "@/lib/session";

export async function POST() {
  try {
    const token =
      (
        await cookies()
      ).get(
        "lumintu_token"
      )?.value;

    const session =
      getSession(token);

    if (session) {
      createAuditLog({
        userId:
          session.id,
        action:
          "LOGOUT",
        entity:
          "AUTH",
        description:
          "User logout",
      });
    }

    (
      await cookies()
    ).set(
      "lumintu_token",
      "",
      {
        expires:
          new Date(0),
        path: "/",
      }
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