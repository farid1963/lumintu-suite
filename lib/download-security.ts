import db from "@/lib/db";

export interface DownloadAccessResult {
  allowed: boolean;
  reason?: string;
  productId?: number;
  mediaId?: number;
}

export function validateDownloadAccess(
  memberId: number,
  mediaId: number
): DownloadAccessResult {
  const file = db
    .prepare(`
      SELECT
        pf.productId,
        pf.mediaId
      FROM product_files pf
      WHERE pf.mediaId = ?
      LIMIT 1
    `)
    .get(mediaId) as any;

  if (!file) {
    return {
      allowed: false,
      reason: "File not found",
    };
  }

  const ownership = db
    .prepare(`
      SELECT id
      FROM member_products
      WHERE memberId = ?
      AND productId = ?
      LIMIT 1
    `)
    .get(
      memberId,
      file.productId
    );

  if (!ownership) {
    return {
      allowed: false,
      reason:
        "Product not owned",
    };
  }

  return {
    allowed: true,
    productId:
      file.productId,
    mediaId:
      file.mediaId,
  };
}

export function getDownloadCount(
  memberId: number,
  mediaId: number
) {
  const row = db
    .prepare(`
      SELECT
        COUNT(*) as total
      FROM download_logs
      WHERE memberId = ?
      AND mediaId = ?
    `)
    .get(
      memberId,
      mediaId
    ) as any;

  return row?.total || 0;
}