import db from "@/lib/db";
import {
  getProducts,
  createProduct,
} from "@/lib/product-service";

export async function GET() {
  try {
    const products =
      await getProducts();

    const result = products.map(
      (product: any) => {
        const files = db
          .prepare(
            `
            SELECT
              pf.id,
              pf.mediaId,
              m.filename,
              m.originalName,
              m.url,
              m.mimeType,
              m.size
            FROM product_files pf
            INNER JOIN media m
              ON m.id = pf.mediaId
            WHERE pf.productId = ?
          `
          )
          .all(product.id);

        return {
          ...product,
          files,
        };
      }
    );

    return Response.json({
      success: true,
      products: result,
    });
  } catch (error) {
    console.error(error);

    return Response.json(
      {
        success: false,
        message:
          "Failed load products",
      },
      {
        status: 500,
      }
    );
  }
}

export async function POST(
  request: Request
) {
  try {
    const body =
      await request.json();

    const {
      title,
      slug,

      shortDescription,
      description,

      category,

      price,

      thumbnail,

      gallery,

      sku,

      stock,

      status,

      featured,

      productType,

      seoTitle,
      seoDescription,

      demoUrl,

      downloadLimit,

      thumbnailId,

      galleryAssetIds,

      downloadFileIds,
    } = body;

    if (!title || !slug) {
      return Response.json(
        {
          success: false,
          message:
            "Title and slug are required",
        },
        {
          status: 400,
        }
      );
    }

    const result =
      await createProduct({
        title,
        slug,

        shortDescription:
          shortDescription || "",

        description:
          description || "",

        category:
          category || "",

        price:
          Number(price) || 0,

        thumbnail:
          thumbnail || "",

        gallery:
          JSON.stringify(
            gallery || []
          ),

        sku:
          sku || "",

        stock:
          Number(stock) || 0,

        status:
          status ||
          "draft",

        featured:
          Number(
            featured
          ) || 0,

        productType:
          productType ||
          "digital",

        seoTitle:
          seoTitle || "",

        seoDescription:
          seoDescription ||
          "",

        demoUrl:
          demoUrl || "",

        downloadLimit:
          Number(
            downloadLimit
          ) || 0,
      });

    const productId =
      Number(
        result.lastInsertRowid
      );

    const insertFile =
      db.prepare(`
        INSERT INTO product_files (
          productId,
          mediaId
        )
        VALUES (?, ?)
      `);

    const mediaIds =
      new Set<number>();

    if (thumbnailId) {
      mediaIds.add(
        Number(thumbnailId)
      );
    }

    if (
      Array.isArray(
        galleryAssetIds
      )
    ) {
      galleryAssetIds.forEach(
        (id: number) =>
          mediaIds.add(
            Number(id)
          )
      );
    }

    if (
      Array.isArray(
        downloadFileIds
      )
    ) {
      downloadFileIds.forEach(
        (id: number) =>
          mediaIds.add(
            Number(id)
          )
      );
    }

    for (const mediaId of mediaIds) {
      insertFile.run(
        productId,
        mediaId
      );
    }

    return Response.json({
      success: true,
      id: productId,
    });
  } catch (error) {
    console.error(error);

    return Response.json(
      {
        success: false,
        message:
          "Failed create product",
      },
      {
        status: 500,
      }
    );
  }
}