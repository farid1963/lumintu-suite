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

    const products = db
      .prepare(`
        SELECT
          mp.id,
          mp.orderId,

          p.id as productId,
          p.title,
          p.thumbnail,
          p.description,

          p.productType

        FROM member_products mp

        INNER JOIN products p
          ON p.id = mp.productId

        WHERE mp.memberId = ?

        ORDER BY mp.id DESC
      `)
      .all(memberId);

    return Response.json({
      success: true,
      products,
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