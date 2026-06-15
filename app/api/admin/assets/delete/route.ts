import { NextRequest, NextResponse } from "next/server";
import path from "path";
import fs from "fs/promises";
import { query } from "@/lib/postgres";

export async function POST(
  request: NextRequest
) {
  try {
    const body =
      await request.json();

    const result =
      await query(
        `
        SELECT *
        FROM media
        WHERE id = $1
        `,
        [body.id]
      );

    const asset =
      result.rows[0];

    if (!asset) {
      return NextResponse.json(
        {
          success: false,
        },
        {
          status: 404,
        }
      );
    }

    const filePath =
      path.join(
        process.cwd(),
        "public",
        asset.url
      );

    try {
      await fs.unlink(
        filePath
      );
    } catch {}

    await query(
      `
      DELETE FROM media
      WHERE id = $1
      `,
      [body.id]
    );

    return NextResponse.json({
      success: true,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
      },
      {
        status: 500,
      }
    );
  }
}