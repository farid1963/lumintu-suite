import crypto from "crypto";

export function verifyMidtransSignature(
  orderId: string,
  statusCode: string,
  grossAmount: string,
  signatureKey: string
) {
  const serverKey =
    process.env
      .MIDTRANS_SERVER_KEY || "";

  const raw =
    orderId +
    statusCode +
    grossAmount +
    serverKey;

  const expected =
    crypto
      .createHash("sha512")
      .update(raw)
      .digest("hex");

  return (
    expected ===
    signatureKey
  );
}