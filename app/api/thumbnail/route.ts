import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    success: true,
    message: "Thumbnail API Ready",
  });
}

export async function POST() {
  return NextResponse.json({
    success: true,
    message: "Thumbnail Generated",
  });
}