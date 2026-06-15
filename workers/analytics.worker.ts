// workers/analytics.worker.ts

import { Job } from "bullmq";
import { createWorker } from "@/lib/queue";

interface AnalyticsJobData {
  event: string;
  userId?: string;
  metadata?: Record<string, any>;
}

async function processAnalytics(
  job: Job<AnalyticsJobData>
) {
  const data = job.data;

  console.log(
    "[ANALYTICS]",
    JSON.stringify(data)
  );

  return {
    success: true,
    processedAt: new Date().toISOString(),
  };
}

export default createWorker(
  "analytics",
  processAnalytics
);