import db from "./db";
import { affiliateService } from "./affiliate-service";

export function trackAffiliateVisit(
  refCode: string,
  productId?: number,
  ipAddress?: string,
  userAgent?: string
) {
  const affiliate =
    affiliateService.getAffiliateByCode(
      refCode
    );

  if (!affiliate) {
    return null;
  }

  affiliateService.trackClick(
    (affiliate as any).id,
    productId,
    refCode,
    ipAddress,
    userAgent
  );

  return affiliate;
}

export function getAffiliateByRef(
  refCode: string
) {
  return affiliateService.getAffiliateByCode(
    refCode
  );
}

export function createAffiliateSale(
  refCode: string,
  orderId: number,
  productId: number,
  saleAmount: number,
  memberId?: number
) {
  const affiliate =
    affiliateService.getAffiliateByCode(
      refCode
    );

  if (!affiliate) {
    return null;
  }

  return affiliateService.trackSale(
    (affiliate as any).id,
    memberId || null,
    orderId,
    productId,
    saleAmount
  );
}

export function saveAffiliateRef(
  refCode: string
) {
  if (
    typeof window ===
    "undefined"
  )
    return;

  localStorage.setItem(
    "affiliate_ref",
    refCode
  );
}

export function getAffiliateRef() {
  if (
    typeof window ===
    "undefined"
  )
    return null;

  return localStorage.getItem(
    "affiliate_ref"
  );
}

export function clearAffiliateRef() {
  if (
    typeof window ===
    "undefined"
  )
    return;

  localStorage.removeItem(
    "affiliate_ref"
  );
}