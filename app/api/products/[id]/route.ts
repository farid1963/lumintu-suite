import { NextRequest } from "next/server";
import db from "@/lib/db";
import {
  getProduct,
  updateProduct,
  deleteProduct,
} from "@/lib/product-service";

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

    const productId =
      Number(id);

    const product =
      await getProduct(
        productId
      );

    if (!product) {
      return Response.json(
        {
          success: false,
          message:
            "Product not found",
        },
        {
          status: 404,
        }
      );
    }

    const files = db
      .prepare(
        `
        SELECT
          pf.id,
          pf.mediaId,
          m.filename,
          m.originalName,
          m.mimeType,
          m.extension,
          m.size,
          m.url
        FROM product_files pf
        INNER JOIN media m
          ON m.id = pf.mediaId
        WHERE pf.productId = ?
      `
      )
      .all(productId);

    return Response.json({
      success: true,
      product: {
        ...product,
        files,
      },
    });
  } catch (error) {
    console.error(error);

    return Response.json(
      {
        success: false,
        message:
          "Failed load product",
      },
      {
        status: 500,
      }
    );
  }
}

export async function PUT(
  request: NextRequest,
  context: RouteContext
) {
  try {
    const { id } =
      await context.params;

    const productId =
      Number(id);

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

    await updateProduct(
      productId,
      {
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
          status || "draft",
        featured:
          Number(featured) || 0,
        productType:
          productType || "digital",
        seoTitle:
          seoTitle || "",
        seoDescription:
          seoDescription || "",
        demoUrl:
          demoUrl || "",
        downloadLimit:
          Number(
            downloadLimit
          ) || 0,
      }
    );

    db.prepare(`
      DELETE FROM product_files
      WHERE productId = ?
    `).run(productId);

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
        (
          mediaId: number
        ) =>
          mediaIds.add(
            Number(mediaId)
          )
      );
    }

    if (
      Array.isArray(
        downloadFileIds
      )
    ) {
      downloadFileIds.forEach(
        (
          mediaId: number
        ) =>
          mediaIds.add(
            Number(mediaId)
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
    });
  } catch (error) {
    console.error(error);

    return Response.json(
      {
        success: false,
        message:
          "Failed update product",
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

    const productId =
      Number(id);

    db.prepare(`
      DELETE FROM product_files
      WHERE productId = ?
    `).run(productId);

    await deleteProduct(
      productId
    );

    return Response.json({
      success: true,
    });
  } catch (error) {
    console.error(error);

    return Response.json(
      {
        success: false,
        message:
          "Failed delete product",
      },
      {
        status: 500,
      }
    );
  }
}