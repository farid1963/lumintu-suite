import nodemailer from "nodemailer";
import { addEmailJob } from "./queue";

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT || 587),
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

export interface SendEmailOptions {
  to: string;
  subject: string;
  html: string;
}

export async function sendEmail(
  options: SendEmailOptions
) {
  return transporter.sendMail({
    from:
      process.env.MAIL_FROM ||
      "noreply@lumintu.com",
    to: options.to,
    subject: options.subject,
    html: options.html,
  });
}

export async function queueEmail(
  options: SendEmailOptions
) {
  return addEmailJob(
    "send-email",
    options
  );
}

export async function sendWelcomeEmail(
  email: string,
  name: string
) {
  return queueEmail({
    to: email,
    subject: "Welcome to LUMINTU Suite",
    html: `
      <h2>Welcome ${name}</h2>
      <p>Your account is ready.</p>
    `,
  });
}

export async function sendOrderEmail(
  email: string,
  orderNumber: string
) {
  return queueEmail({
    to: email,
    subject: `Order ${orderNumber} Created`,
    html: `
      <h2>Order Received</h2>
      <p>Order Number:
      <strong>${orderNumber}</strong></p>
    `,
  });
}

export async function sendOrderReceiptEmail(
  email: string,
  orderId: string | number,
  total: number
) {
  return queueEmail({
    to: email,
    subject: `Receipt Order #${orderId}`,
    html: `
      <h2>Order Receipt</h2>
      <p>Order ID: <strong>${orderId}</strong></p>
      <p>Total: <strong>Rp ${Number(
        total
      ).toLocaleString("id-ID")}</strong></p>
      <p>Thank you for your purchase.</p>
    `,
  });
}

export async function sendLicenseEmail(
  email: string,
  licenseKey: string
) {
  return queueEmail({
    to: email,
    subject: "Your License Key",
    html: `
      <h2>License Activated</h2>
      <pre>${licenseKey}</pre>
    `,
  });
}

export async function sendDownloadEmail(
  email: string,
  downloadUrl: string
) {
  return queueEmail({
    to: email,
    subject: "Download Ready",
    html: `
      <a href="${downloadUrl}">
        Download Product
      </a>
    `,
  });
}

export async function sendAffiliateEmail(
  email: string,
  amount: number
) {
  return queueEmail({
    to: email,
    subject:
      "Affiliate Commission Earned",
    html: `
      <h2>Commission Earned</h2>
      <p>Rp ${amount.toLocaleString(
        "id-ID"
      )}</p>
    `,
  });
}

export async function sendResetEmail(
  email: string,
  resetUrl: string
) {
  return queueEmail({
    to: email,
    subject: "Reset Password",
    html: `
      <h2>Password Reset</h2>
      <p>
        <a href="${resetUrl}">
          Reset Password
        </a>
      </p>
    `,
  });
}

export async function sendPasswordChangedEmail(
  email: string
) {
  return queueEmail({
    to: email,
    subject: "Password Changed",
    html: `
      <h2>Password Updated</h2>
      <p>
        Your password has been changed
        successfully.
      </p>
    `,
  });
}

export default transporter;