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

    const productId =
      Number(
        searchParams.get(
          "productId"
        )
      );

    const files = db
      .prepare(`
        SELECT
          pf.id,

          m.id as mediaId,

          m.filename,
          m.originalName,
          m.url,
          m.mimeType,
          m.size

        FROM product_files pf

        INNER JOIN media m
          ON m.id = pf.mediaId

        WHERE pf.productId = ?
      `)
      .all(productId);

    return Response.json({
      success: true,
      files,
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