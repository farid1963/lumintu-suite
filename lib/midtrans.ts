const MIDTRANS_URL =
  process.env
    .MIDTRANS_IS_PRODUCTION ===
  "true"
    ? "https://app.midtrans.com"
    : "https://app.sandbox.midtrans.com";

export async function createSnapTransaction(
  payload: any
) {
  const serverKey =
    process.env
      .MIDTRANS_SERVER_KEY || "";

  const response =
    await fetch(
      `${MIDTRANS_URL}/snap/v1/transactions`,
      {
        method: "POST",

        headers: {
          Accept:
            "application/json",

          "Content-Type":
            "application/json",

          Authorization:
            `Basic ${Buffer.from(
              serverKey + ":"
            ).toString(
              "base64"
            )}`,
        },

        body: JSON.stringify(
          payload
        ),
      }
    );

  return response.json();
}