import db from "./db";
import bcrypt from "bcryptjs";

export interface Order {
  id?: number;
  customerName: string;
  customerEmail: string;
  total: number;
  status?: string;
}

export interface OrderItem {
  id?: number;
  orderId?: number;
  productId: number;
  productTitle: string;
  price: number;
}

function generateLicenseKey() {
  const chars =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

  const part = () =>
    Array.from({ length: 4 })
      .map(
        () =>
          chars[
            Math.floor(
              Math.random() *
                chars.length
            )
          ]
      )
      .join("");

  return `LUM-${part()}-${part()}-${part()}`;
}

export function createOrder(
  order: Order,
  items: OrderItem[]
) {
  const transaction =
    db.transaction(() => {
      const orderResult = db
        .prepare(
          `
          INSERT INTO orders (
            customerName,
            customerEmail,
            total,
            status
          )
          VALUES (?, ?, ?, ?)
        `
        )
        .run(
          order.customerName,
          order.customerEmail,
          order.total,
          order.status ||
            "pending"
        );

      const orderId = Number(
        orderResult.lastInsertRowid
      );

      const itemStmt =
        db.prepare(
          `
          INSERT INTO order_items (
            orderId,
            productId,
            productTitle,
            price
          )
          VALUES (?, ?, ?, ?)
        `
        );

      for (const item of items) {
        itemStmt.run(
          orderId,
          item.productId,
          item.productTitle,
          item.price
        );
      }

      return orderId;
    });

  return transaction();
}

export function getOrders() {
  return db
    .prepare(
      `
      SELECT *
      FROM orders
      ORDER BY id DESC
    `
    )
    .all();
}

export function getOrder(
  id: number
) {
  const order = db
    .prepare(
      `
      SELECT *
      FROM orders
      WHERE id = ?
    `
    )
    .get(id);

  if (!order) {
    return null;
  }

  const items = db
    .prepare(
      `
      SELECT *
      FROM order_items
      WHERE orderId = ?
      ORDER BY id ASC
    `
    )
    .all(id);

  return {
    ...order,
    items,
  };
}

export function updateOrderStatus(
  id: number,
  status: string
) {
  const result = db
    .prepare(
      `
      UPDATE orders
      SET status = ?
      WHERE id = ?
    `
    )
    .run(status, id);

  if (
    status.toLowerCase() !==
    "paid"
  ) {
    return result;
  }

  const order = db
    .prepare(
      `
      SELECT *
      FROM orders
      WHERE id = ?
    `
    )
    .get(id) as any;

  if (!order) {
    return result;
  }

  let member = db
    .prepare(
      `
      SELECT *
      FROM members
      WHERE email = ?
    `
    )
    .get(
      order.customerEmail
    ) as any;

  /*
   * AUTO CREATE MEMBER
   */

  if (!member) {
    const tempPassword =
      Math.random()
        .toString(36)
        .slice(-10);

    const hashedPassword =
      bcrypt.hashSync(
        tempPassword,
        10
      );

    const memberResult =
      db.prepare(
        `
        INSERT INTO members (
          name,
          email,
          password
        )
        VALUES (?, ?, ?)
      `
      ).run(
        order.customerName,
        order.customerEmail,
        hashedPassword
      );

    member = {
      id: Number(
        memberResult.lastInsertRowid
      ),
      name: order.customerName,
      email:
        order.customerEmail,
    };

    console.log(
      "AUTO MEMBER CREATED:",
      order.customerEmail
    );
  }

  const items = db
    .prepare(
      `
      SELECT *
      FROM order_items
      WHERE orderId = ?
    `
    )
    .all(id) as any[];

  for (const item of items) {
    /*
     * MEMBER PRODUCT
     */

    const memberProduct =
      db
        .prepare(
          `
          SELECT id
          FROM member_products
          WHERE
            memberId = ?
            AND productId = ?
            AND orderId = ?
        `
        )
        .get(
          member.id,
          item.productId,
          id
        );

    if (!memberProduct) {
      db.prepare(
        `
        INSERT INTO member_products (
          memberId,
          productId,
          orderId
        )
        VALUES (?, ?, ?)
      `
      ).run(
        member.id,
        item.productId,
        id
      );
    }

    /*
     * LICENSE KEY
     */

    const license =
      db
        .prepare(
          `
          SELECT id
          FROM license_keys
          WHERE
            memberId = ?
            AND productId = ?
            AND orderId = ?
        `
        )
        .get(
          member.id,
          item.productId,
          id
        );

    if (!license) {
      db.prepare(
        `
        INSERT INTO license_keys (
          productId,
          memberId,
          orderId,
          licenseKey,
          status
        )
        VALUES (?, ?, ?, ?, ?)
      `
      ).run(
        item.productId,
        member.id,
        id,
        generateLicenseKey(),
        "active"
      );
    }

    /*
     * DOWNLOAD ACCESS
     */

    const download =
      db
        .prepare(
          `
          SELECT id
          FROM downloads
          WHERE
            memberId = ?
            AND productId = ?
        `
        )
        .get(
          member.id,
          item.productId
        );

    if (!download) {
      db.prepare(
        `
        INSERT INTO downloads (
          memberId,
          productId,
          downloadCount
        )
        VALUES (?, ?, 0)
      `
      ).run(
        member.id,
        item.productId
      );
    }
  }

  return result;
}

export function deleteOrder(
  id: number
) {
  return db
    .prepare(
      `
      DELETE FROM orders
      WHERE id = ?
    `
    )
    .run(id);
}