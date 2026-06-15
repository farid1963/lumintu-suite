// workers/affiliate.worker.ts

import { Job } from "bullmq";
import { createWorker } from "@/lib/queue";
import { sendAffiliateEmail } from "@/lib/email";

interface AffiliateJobData {
  affiliateId: string;
  affiliateEmail: string;

  orderId: string;
  orderAmount: number;

  commissionRate: number;
}

async function processAffiliate(
  job: Job<AffiliateJobData>
) {
  const data = job.data;

  const commission =
    (data.orderAmount * data.commissionRate) / 100;

  await sendAffiliateEmail(
    data.affiliateEmail,
    commission
  );

  return {
    success: true,
    affiliateId: data.affiliateId,
    commission,
    processedAt: new Date().toISOString(),
  };
}

export default createWorker(
  "affiliate",
  processAffiliate
);