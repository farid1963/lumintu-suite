"use client";

import {
  useParams,
} from "next/navigation";
import {
  useEffect,
  useState,
} from "react";

export default function AffiliateDetailPage() {
  const params =
    useParams();

  const [sales, setSales] =
    useState<any[]>([]);

  const [loading, setLoading] =
    useState(true);

  async function loadData() {
    try {
      const response =
        await fetch(
          `/api/affiliate-sales?affiliateId=${params.id}`
        );

      const result =
        await response.json();

      if (result.success) {
        setSales(
          result.sales
        );
      }
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-8">
        Affiliate Sales
      </h1>

      <div className="bg-white border rounded-xl overflow-hidden">
        {loading ? (
          <div className="p-10">
            Loading...
          </div>
        ) : (
          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th className="p-4 text-left">
                  Product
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
              </tr>
            </thead>

            <tbody>
              {sales.map(
                (sale) => (
                  <tr
                    key={
                      sale.id
                    }
                    className="border-b"
                  >
                    <td className="p-4">
                      {
                        sale.productTitle
                      }
                    </td>

                    <td className="p-4">
                      Rp{" "}
                      {Number(
                        sale.saleAmount
                      ).toLocaleString()}
                    </td>

                    <td className="p-4">
                      Rp{" "}
                      {Number(
                        sale.commissionAmount
                      ).toLocaleString()}
                    </td>

                    <td className="p-4">
                      {
                        sale.status
                      }
                    </td>
                  </tr>
                )
              )}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}