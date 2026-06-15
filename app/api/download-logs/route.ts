import db from "@/lib/db";

export async function GET(
  request: Request
) {
  try {
    const { searchParams } =
      new URL(request.url);

    const memberId =
      Number(
        searchParams.get(
          "memberId"
        )
      );

    const logs = db
      .prepare(`
        SELECT *
        FROM download_logs
        WHERE memberId = ?
        ORDER BY id DESC
      `)
      .all(memberId);

    return Response.json({
      success: true,
      logs,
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