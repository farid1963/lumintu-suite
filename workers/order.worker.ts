import { Job } from "bullmq";
import { createWorker } from "@/lib/queue";
import {
  sendOrderEmail,
  sendLicenseEmail,
} from "@/lib/email";

interface OrderJobData {
  orderId: string;
  orderNumber: string;

  customerEmail: string;
  customerName: string;

  productId: string;
  productName: string;

  amount: number;

  generateLicense?: boolean;
}

async function generateLicenseKey() {
  const chars =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

  let key = "";

  for (let i = 0; i < 25; i++) {
    key += chars.charAt(
      Math.floor(
        Math.random() * chars.length
      )
    );

    if (
      (i + 1) % 5 === 0 &&
      i !== 24
    ) {
      key += "-";
    }
  }

  return key;
}

async function processOrder(
  job: Job<OrderJobData>
) {
  const data = job.data;

  console.log(
    `[ORDER WORKER] Processing order ${data.orderNumber}`
  );

  try {
    await sendOrderEmail(
      data.customerEmail,
      data.orderNumber
    );

    let licenseKey: string | null =
      null;

    if (data.generateLicense) {
      licenseKey =
        await generateLicenseKey();

      await sendLicenseEmail(
        data.customerEmail,
        licenseKey
      );
    }

    console.log(
      `[ORDER WORKER] Completed order ${data.orderNumber}`
    );

    return {
      success: true,
      orderId: data.orderId,
      orderNumber:
        data.orderNumber,
      licenseKey,
      processedAt:
        new Date().toISOString(),
    };
  } catch (error) {
    console.error(
      `[ORDER WORKER] Failed order ${data.orderNumber}`,
      error
    );

    throw error;
  }
}

const worker = createWorker(
  "order",
  processOrder
);

console.log(
  "[ORDER WORKER] Started successfully"
);

export default worker;