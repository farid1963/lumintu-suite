import db from "./db";

export interface Affiliate {
  id: number;
  memberId: number;
  code: string;
  commissionRate: number;
  totalClicks: number;
  totalSales: number;
  totalEarnings: number;
  status: string;
}

export const affiliateService = {
  createAffiliate(
    memberId: number,
    code: string
  ) {
    const stmt = db.prepare(`
      INSERT INTO affiliates (
        memberId,
        code
      )
      VALUES (?, ?)
    `);

    return stmt.run(
      memberId,
      code.toUpperCase()
    );
  },

  getAffiliateByCode(
    code: string
  ) {
    return db
      .prepare(`
        SELECT *
        FROM affiliates
        WHERE code = ?
      `)
      .get(
        code.toUpperCase()
      );
  },

  getAffiliateByMember(
    memberId: number
  ) {
    return db
      .prepare(`
        SELECT *
        FROM affiliates
        WHERE memberId = ?
      `)
      .get(memberId);
  },

  getAllAffiliates() {
    return db
      .prepare(`
        SELECT
          a.*,
          m.name,
          m.email
        FROM affiliates a
        LEFT JOIN members m
          ON m.id = a.memberId
        ORDER BY a.id DESC
      `)
      .all();
  },

  trackClick(
    affiliateId: number,
    productId?: number,
    refCode?: string,
    ipAddress?: string,
    userAgent?: string
  ) {
    db.prepare(`
      INSERT INTO affiliate_clicks (
        affiliateId,
        productId,
        refCode,
        ipAddress,
        userAgent
      )
      VALUES (?, ?, ?, ?, ?)
    `).run(
      affiliateId,
      productId || null,
      refCode || null,
      ipAddress || null,
      userAgent || null
    );

    db.prepare(`
      UPDATE affiliates
      SET totalClicks =
        totalClicks + 1
      WHERE id = ?
    `).run(
      affiliateId
    );
  },

  trackSale(
    affiliateId: number,
    memberId: number | null,
    orderId: number,
    productId: number,
    saleAmount: number
  ) {
    const affiliate =
      db.prepare(`
        SELECT *
        FROM affiliates
        WHERE id = ?
      `).get(
        affiliateId
      ) as Affiliate;

    if (!affiliate)
      return null;

    const commission =
      (
        saleAmount *
        affiliate.commissionRate
      ) / 100;

    db.prepare(`
      INSERT INTO affiliate_sales (
        affiliateId,
        memberId,
        orderId,
        productId,
        saleAmount,
        commissionAmount
      )
      VALUES (?, ?, ?, ?, ?, ?)
    `).run(
      affiliateId,
      memberId,
      orderId,
      productId,
      saleAmount,
      commission
    );

    db.prepare(`
      UPDATE affiliates
      SET
        totalSales =
          totalSales + 1,
        totalEarnings =
          totalEarnings + ?
      WHERE id = ?
    `).run(
      commission,
      affiliateId
    );

    return commission;
  },

  getStats(
    affiliateId: number
  ) {
    const affiliate =
      db.prepare(`
        SELECT *
        FROM affiliates
        WHERE id = ?
      `).get(
        affiliateId
      );

    const sales =
      db.prepare(`
        SELECT *
        FROM affiliate_sales
        WHERE affiliateId = ?
        ORDER BY id DESC
      `).all(
        affiliateId
      );

    const clicks =
      db.prepare(`
        SELECT COUNT(*) as total
        FROM affiliate_clicks
        WHERE affiliateId = ?
      `).get(
        affiliateId
      );

    return {
      affiliate,
      sales,
      clicks,
    };
  },

  generateCode(
    name: string
  ) {
    const prefix =
      name
        .replace(
          /[^a-zA-Z]/g,
          ""
        )
        .toUpperCase()
        .substring(
          0,
          6
        );

    const random =
      Math.floor(
        1000 +
          Math.random() *
            9000
      );

    return `${prefix}${random}`;
  },
};