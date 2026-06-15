import db from "@/lib/db";

export async function POST(
  request: Request
) {
  try {
    const body =
      await request.json();

    const {
      memberId,
      productId,
      mediaId,
      ipAddress,
    } = body;

    db.prepare(`
      INSERT INTO download_logs (
        memberId,
        productId,
        mediaId,
        ipAddress
      )
      VALUES (?, ?, ?, ?)
    `).run(
      memberId,
      productId,
      mediaId,
      ipAddress || ""
    );

    return Response.json({
      success: true,
    });
  } catch (error) {
    console.error(error);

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