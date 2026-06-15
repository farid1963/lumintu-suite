import { Job } from "bullmq";
import { createWorker } from "@/lib/queue";

interface EmailJobData {
  to: string;
  subject: string;
  html: string;
}

async function processEmail(
  job: Job<EmailJobData>
) {
  const { to, subject, html } = job.data;

  console.log(
    `[EMAIL WORKER] Sending email to ${to}`
  );

  try {
    const { sendEmail } = await import(
      "@/lib/email"
    );

    await sendEmail({
      to,
      subject,
      html,
    });

    console.log(
      `[EMAIL WORKER] Email sent to ${to}`
    );

    return {
      success: true,
      to,
      sentAt: new Date().toISOString(),
    };
  } catch (error) {
    console.error(
      `[EMAIL WORKER] Failed sending email to ${to}`,
      error
    );

    throw error;
  }
}

const worker = createWorker(
  "email",
  processEmail
);

console.log(
  "[EMAIL WORKER] Started successfully"
);

export default worker;