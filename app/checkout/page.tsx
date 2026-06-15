"use client";

import { useState } from "react";

declare global {
  interface Window {
    snap: any;
  }
}

export default function CheckoutPage() {
  const [loading, setLoading] =
    useState(false);

  const [customerName, setCustomerName] =
    useState("");

  const [customerEmail, setCustomerEmail] =
    useState("");

  async function handleCheckout() {
    if (
      !customerName ||
      !customerEmail
    ) {
      alert(
        "Nama dan Email wajib diisi"
      );
      return;
    }

    try {
      setLoading(true);

      const response =
        await fetch(
          "/api/midtrans/token",
          {
            method: "POST",
            headers: {
              "Content-Type":
                "application/json",
            },
            body: JSON.stringify({
              customerName,
              customerEmail,
              items: [
                {
                  productId: 1,
                  productTitle:
                    "Facebook Automation",
                  price: 149000,
                },
              ],
            }),
          }
        );

      const result =
        await response.json();

      if (!result.success) {
        throw new Error(
          "Failed create transaction"
        );
      }

      window.snap.pay(
        result.token,
        {
          onSuccess() {
            alert(
              "Pembayaran berhasil"
            );

            window.location.href =
              "/member";
          },

          onPending() {
            alert(
              "Menunggu pembayaran"
            );
          },

          onError() {
            alert(
              "Pembayaran gagal"
            );
          },

          onClose() {
            console.log(
              "Popup ditutup"
            );
          },
        }
      );
    } catch (error) {
      console.error(error);

      alert(
        "Terjadi kesalahan"
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <script
        src="https://app.sandbox.midtrans.com/snap/snap.js"
        data-client-key={
          process.env
            .NEXT_PUBLIC_MIDTRANS_CLIENT_KEY
        }
      />

      <div className="mx-auto max-w-6xl">
        <div className="mb-8">
          <h1 className="text-5xl font-black">
            Checkout
          </h1>

          <p className="mt-3 text-slate-500">
            Lengkapi data untuk
            mendapatkan akses produk.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <div className="rounded-[32px] bg-white p-8 shadow-xl">
              <h2 className="mb-6 text-2xl font-black">
                Data Pembeli
              </h2>

              <div className="space-y-5">
                <input
                  type="text"
                  value={
                    customerName
                  }
                  onChange={(e) =>
                    setCustomerName(
                      e.target.value
                    )
                  }
                  placeholder="Nama Lengkap"
                  className="w-full rounded-2xl border p-4"
                />

                <input
                  type="email"
                  value={
                    customerEmail
                  }
                  onChange={(e) =>
                    setCustomerEmail(
                      e.target.value
                    )
                  }
                  placeholder="Email"
                  className="w-full rounded-2xl border p-4"
                />
              </div>
            </div>
          </div>

          <div>
            <div className="rounded-[32px] bg-white p-8 shadow-xl">
              <h2 className="text-2xl font-black">
                Ringkasan Pesanan
              </h2>

              <div className="mt-6">
                <div className="flex justify-between">
                  <span>
                    Facebook
                    Automation
                  </span>

                  <span>
                    Rp 149.000
                  </span>
                </div>

                <div className="mt-6 border-t pt-6">
                  <div className="flex justify-between text-xl font-black">
                    <span>Total</span>

                    <span className="text-purple-600">
                      Rp 149.000
                    </span>
                  </div>
                </div>
              </div>

              <button
                onClick={
                  handleCheckout
                }
                disabled={loading}
                className="mt-8 w-full rounded-2xl bg-purple-600 py-4 font-bold text-white"
              >
                {loading
                  ? "Memproses..."
                  : "Bayar Sekarang"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}