import { NextResponse } from "next/server";
import db from "@/lib/db";

export async function GET() {
  try {
    const assets = db
      .prepare(`
        SELECT *
        FROM media
        ORDER BY id DESC
      `)
      .all();

    return NextResponse.json({
      success: true,
      assets,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        assets: [],
      },
      {
        status: 500,
      }
    );
  }
}