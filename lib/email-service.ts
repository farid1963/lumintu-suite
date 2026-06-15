import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT),
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

export async function sendLicenseEmail({
  email,
  name,
  productName,
  licenseKey,
}: {
  email: string;
  name: string;
  productName: string;
  licenseKey: string;
}) {
  await transporter.sendMail({
    from: process.env.MAIL_FROM,
    to: email,
    subject: `License Key - ${productName}`,
    html: `
      <h2>Hello ${name}</h2>

      <p>Your payment has been confirmed.</p>

      <p>
        Product:
        <strong>${productName}</strong>
      </p>

      <p>
        License Key:
      </p>

      <div style="
        padding:15px;
        background:#f4f4f4;
        font-size:18px;
        font-weight:bold;
        border-radius:8px;
      ">
        ${licenseKey}
      </div>

      <br>

      <a href="${process.env.APP_URL}/login">
        Login Member Area
      </a>

      <br><br>

      <a href="${process.env.APP_URL}/account/products">
        My Products
      </a>

      <br><br>

      <p>
        Thank you for using LUMINTU Suite.
      </p>
    `,
  });
}