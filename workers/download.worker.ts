// workers/download.worker.ts

import { Job } from "bullmq";
import { createWorker } from "@/lib/queue";
import { sendDownloadEmail } from "@/lib/email";

interface DownloadJobData {
  email: string;
  downloadUrl: string;
}

async function processDownload(
  job: Job<DownloadJobData>
) {
  const data = job.data;

  await sendDownloadEmail(
    data.email,
    data.downloadUrl
  );

  return {
    success: true,
    processedAt: new Date().toISOString(),
  };
}

export default createWorker(
  "download",
  processDownload
);