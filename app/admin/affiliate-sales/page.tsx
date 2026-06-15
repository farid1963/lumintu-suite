"use client";

import { useEffect, useState } from "react";

interface AffiliateSale {
  id: number;
  affiliateId: number;
  memberId: number | null;
  orderId: number | null;
  productId: number | null;
  saleAmount: number;
  commissionAmount: number;
  status: string;
  createdAt: string;
  affiliateCode?: string;
  memberName?: string;
}

export default function AffiliateSalesPage() {
  const [sales, setSales] =
    useState<AffiliateSale[]>([]);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    loadSales();
  }, []);

  async function loadSales() {
    try {
      const res = await fetch(
        "/api/admin/affiliate-sales",
        {
          cache: "no-store",
        }
      );

      const data =
        await res.json();

      setSales(
        data.sales || []
      );
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  const pending =
    sales
      .filter(
        (sale) =>
          sale.status ===
          "pending"
      )
      .reduce(
        (
          total,
          sale
        ) =>
          total +
          Number(
            sale.commissionAmount
          ),
        0
      );

  const approved =
    sales
      .filter(
        (sale) =>
          sale.status ===
          "approved"
      )
      .reduce(
        (
          total,
          sale
        ) =>
          total +
          Number(
            sale.commissionAmount
          ),
        0
      );

  const paid =
    sales
      .filter(
        (sale) =>
          sale.status ===
          "paid"
      )
      .reduce(
        (
          total,
          sale
        ) =>
          total +
          Number(
            sale.commissionAmount
          ),
        0
      );

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-black">
          Affiliate Sales
        </h1>

        <p className="mt-2 text-slate-500">
          Affiliate commissions and payouts
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <div className="rounded-3xl border bg-white p-6">
          <div className="text-sm text-slate-500">
            Total Records
          </div>

          <div className="mt-2 text-3xl font-black">
            {sales.length}
          </div>
        </div>

        <div className="rounded-3xl border bg-white p-6">
          <div className="text-sm text-slate-500">
            Pending
          </div>

          <div className="mt-2 text-3xl font-black text-yellow-600">
            Rp{" "}
            {pending.toLocaleString(
              "id-ID"
            )}
          </div>
        </div>

        <div className="rounded-3xl border bg-white p-6">
          <div className="text-sm text-slate-500">
            Approved
          </div>

          <div className="mt-2 text-3xl font-black text-blue-600">
            Rp{" "}
            {approved.toLocaleString(
              "id-ID"
            )}
          </div>
        </div>

        <div className="rounded-3xl border bg-white p-6">
          <div className="text-sm text-slate-500">
            Paid
          </div>

          <div className="mt-2 text-3xl font-black text-green-600">
            Rp{" "}
            {paid.toLocaleString(
              "id-ID"
            )}
          </div>
        </div>
      </div>

      <div className="overflow-hidden rounded-3xl border bg-white">
        <table className="w-full">
          <thead>
            <tr className="border-b bg-slate-50">
              <th className="p-4 text-left">
                Affiliate
              </th>

              <th className="p-4 text-left">
                Order
              </th>

              <th className="p-4 text-left">
                Sale
              </th>

              <th className="p-4 text-left">
                Commission
              </th>

              <th className="p-4 text-left">
                Status
              </th>

              <th className="p-4 text-left">
                Date
              </th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td
                  colSpan={6}
                  className="p-8 text-center"
                >
                  Loading...
                </td>
              </tr>
            ) : sales.length ===
              0 ? (
              <tr>
                <td
                  colSpan={6}
                  className="p-8 text-center text-slate-500"
                >
                  No affiliate sales found
                </td>
              </tr>
            ) : (
              sales.map((sale) => (
                <tr
                  key={sale.id}
                  className="border-b"
                >
                  <td className="p-4">
                    <div>
                      <div className="font-semibold">
                        {sale.affiliateCode}
                      </div>

                      <div className="text-xs text-slate-500">
                        {sale.memberName}
                      </div>
                    </div>
                  </td>

                  <td className="p-4">
                    #{sale.orderId}
                  </td>

                  <td className="p-4">
                    Rp{" "}
                    {Number(
                      sale.saleAmount
                    ).toLocaleString(
                      "id-ID"
                    )}
                  </td>

                  <td className="p-4 font-bold">
                    Rp{" "}
                    {Number(
                      sale.commissionAmount
                    ).toLocaleString(
                      "id-ID"
                    )}
                  </td>

                  <td className="p-4">
                    <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold">
                      {sale.status}
                    </span>
                  </td>

                  <td className="p-4">
                    {new Date(
                      sale.createdAt
                    ).toLocaleDateString(
                      "id-ID"
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}