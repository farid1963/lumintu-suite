import { NextResponse } from "next/server";
import { healthCheck } from "@/lib/postgres";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const healthy =
      await healthCheck();

    return NextResponse.json({
      success: true,
      status: healthy
        ? "healthy"
        : "unhealthy",
      timestamp:
        new Date().toISOString(),
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        status: "error",
        error:
          error instanceof Error
            ? error.message
            : "Unknown error",
      },
      {
        status: 500,
      }
    );
  }
}