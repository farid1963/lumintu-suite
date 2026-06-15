"use client";

import {
  useEffect,
  useState,
} from "react";

export default function WithdrawsPage() {
  const [rows, setRows] =
    useState<any[]>([]);

  useEffect(() => {
    fetch(
      "/api/withdraws"
    )
      .then((r) =>
        r.json()
      )
      .then((r) =>
        setRows(
          r.withdraws || []
        )
      );
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-8">
        Affiliate Payouts
      </h1>

      <div className="bg-white border rounded-xl overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b">
              <th className="p-4">
                Affiliate
              </th>
              <th className="p-4">
                Sale
              </th>
              <th className="p-4">
                Commission
              </th>
            </tr>
          </thead>

          <tbody>
            {rows.map(
              (row) => (
                <tr
                  key={
                    row.id
                  }
                  className="border-b"
                >
                  <td className="p-4">
                    {
                      row.affiliateId
                    }
                  </td>

                  <td className="p-4">
                    Rp{" "}
                    {Number(
                      row.saleAmount
                    ).toLocaleString()}
                  </td>

                  <td className="p-4">
                    Rp{" "}
                    {Number(
                      row.commissionAmount
                    ).toLocaleString()}
                  </td>
                </tr>
              )
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}