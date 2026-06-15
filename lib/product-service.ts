import db from "./db";

export interface Product {
  id?: number;
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  category: string;
  price: number;
  thumbnail?: string;
  gallery?: string;
  sku?: string;
  stock?: number;
  status?: string;
  featured?: number;
  productType?: string;
  seoTitle?: string;
  seoDescription?: string;
  demoUrl?: string;
  downloadLimit?: number;
}

export async function getProducts() {
  try {
    return db
      .prepare(
        `
        SELECT *
        FROM products
        ORDER BY id DESC
      `
      )
      .all();
  } catch (error) {
    console.error(
      "[GET_PRODUCTS_ERROR]",
      error
    );

    return [];
  }
}

export async function getProductsPaginated(
  page = 1,
  limit = 12,
  search = ""
) {
  try {
    const offset =
      (page - 1) * limit;

    let products: any[] = [];
    let total = 0;

    if (search) {
      products = db
        .prepare(
          `
          SELECT *
          FROM products
          WHERE
            title LIKE ?
            OR shortDescription LIKE ?
          ORDER BY id DESC
          LIMIT ?
          OFFSET ?
        `
        )
        .all(
          `%${search}%`,
          `%${search}%`,
          limit,
          offset
        );

      const count =
        db
          .prepare(
            `
            SELECT COUNT(*) as total
            FROM products
            WHERE
              title LIKE ?
              OR shortDescription LIKE ?
          `
          )
          .get(
            `%${search}%`,
            `%${search}%`
          ) as any;

      total =
        Number(count?.total || 0);
    } else {
      products = db
        .prepare(
          `
          SELECT *
          FROM products
          ORDER BY id DESC
          LIMIT ?
          OFFSET ?
        `
        )
        .all(limit, offset);

      const count =
        db
          .prepare(
            `
            SELECT COUNT(*) as total
            FROM products
          `
          )
          .get() as any;

      total =
        Number(count?.total || 0);
    }

    return {
      products,
      total,
      page,
      limit,
      totalPages:
        Math.ceil(
          total / limit
        ) || 1,
    };
  } catch (error) {
    console.error(
      "[GET_PRODUCTS_PAGINATED_ERROR]",
      error
    );

    return {
      products: [],
      total: 0,
      page,
      limit,
      totalPages: 1,
    };
  }
}

export async function getProduct(
  id: number
) {
  try {
    return (
      db
        .prepare(
          `
          SELECT *
          FROM products
          WHERE id = ?
        `
        )
        .get(id) || null
    );
  } catch (error) {
    console.error(
      "[GET_PRODUCT_ERROR]",
      error
    );

    return null;
  }
}

export async function createProduct(
  product: Product
) {
  const result =
    db
      .prepare(
        `
      INSERT INTO products (
        slug,
        title,
        shortDescription,
        description,
        category,
        price,
        thumbnail,
        sku,
        stock,
        status,
        featured,
        productType,
        seoTitle,
        seoDescription,
        demoUrl,
        downloadLimit
      )
      VALUES (
        ?,?,?,?,?,?,
        ?,?,?,?,?,
        ?,?,?,?,?
      )
    `
      )
      .run(
        product.slug,
        product.title,
        product.shortDescription,
        product.description,
        product.category,
        product.price,
        product.thumbnail || "",
        product.sku || "",
        product.stock || 0,
        product.status ||
          "draft",
        product.featured || 0,
        product.productType ||
          "digital",
        product.seoTitle || "",
        product.seoDescription ||
          "",
        product.demoUrl || "",
        product.downloadLimit ||
          0
      );

  return {
    lastInsertRowid:
      result.lastInsertRowid,
  };
}

export async function updateProduct(
  id: number,
  product: Product
) {
  db.prepare(
    `
    UPDATE products
    SET
      slug = ?,
      title = ?,
      shortDescription = ?,
      description = ?,
      category = ?,
      price = ?,
      thumbnail = ?,
      sku = ?,
      stock = ?,
      status = ?,
      featured = ?,
      productType = ?,
      seoTitle = ?,
      seoDescription = ?,
      demoUrl = ?,
      downloadLimit = ?,
      updatedAt = CURRENT_TIMESTAMP
    WHERE id = ?
  `
  ).run(
    product.slug,
    product.title,
    product.shortDescription,
    product.description,
    product.category,
    product.price,
    product.thumbnail || "",
    product.sku || "",
    product.stock || 0,
    product.status || "draft",
    product.featured || 0,
    product.productType ||
      "digital",
    product.seoTitle || "",
    product.seoDescription ||
      "",
    product.demoUrl || "",
    product.downloadLimit ||
      0,
    id
  );

  return await getProduct(id);
}

export async function deleteProduct(
  id: number
) {
  db.prepare(
    `
    DELETE FROM products
    WHERE id = ?
  `
  ).run(id);

  return true;
}