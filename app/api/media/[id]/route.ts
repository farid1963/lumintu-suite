import { NextRequest } from "next/server";
import db from "@/lib/db";

type RouteContext = {
  params: Promise<{
    id: string;
  }>;
};

export async function GET(
  request: NextRequest,
  context: RouteContext
) {
  try {
    const { id } =
      await context.params;

    const media = db
      .prepare(
        `
        SELECT *
        FROM media
        WHERE id = ?
      `
      )
      .get(Number(id));

    if (!media) {
      return Response.json(
        {
          success: false,
          message:
            "Media not found",
        },
        {
          status: 404,
        }
      );
    }

    return Response.json({
      success: true,
      media,
    });
  } catch (error) {
    console.error(error);

    return Response.json(
      {
        success: false,
        message:
          "Failed load media",
      },
      {
        status: 500,
      }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  context: RouteContext
) {
  try {
    const { id } =
      await context.params;

    db.prepare(
      `
      DELETE FROM media
      WHERE id = ?
    `
    ).run(Number(id));

    return Response.json({
      success: true,
    });
  } catch (error) {
    console.error(error);

    return Response.json(
      {
        success: false,
        message:
          "Failed delete media",
      },
      {
        status: 500,
      }
    );
  }
}