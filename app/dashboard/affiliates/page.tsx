"use client";

import {
  useEffect,
  useState,
} from "react";

export default function AffiliatesPage() {
  const [
    affiliates,
    setAffiliates,
  ] = useState<any[]>([]);

  const [
    loading,
    setLoading,
  ] = useState(true);

  async function loadData() {
    try {
      const response =
        await fetch(
          "/api/affiliates"
        );

      const result =
        await response.json();

      if (result.success) {
        setAffiliates(
          result.affiliates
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
      <div className="mb-8">
        <h1 className="text-3xl font-bold">
          Affiliate Dashboard
        </h1>

        <p className="text-gray-500">
          Affiliate Management
        </p>
      </div>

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
                  Affiliate
                </th>

                <th className="p-4 text-left">
                  Code
                </th>

                <th className="p-4 text-left">
                  Clicks
                </th>

                <th className="p-4 text-left">
                  Sales
                </th>

                <th className="p-4 text-left">
                  Earnings
                </th>
              </tr>
            </thead>

            <tbody>
              {affiliates.map(
                (
                  affiliate
                ) => (
                  <tr
                    key={
                      affiliate.id
                    }
                    className="border-b"
                  >
                    <td className="p-4">
                      {
                        affiliate.name
                      }
                    </td>

                    <td className="p-4 font-mono">
                      {
                        affiliate.code
                      }
                    </td>

                    <td className="p-4">
                      {
                        affiliate.totalClicks
                      }
                    </td>

                    <td className="p-4">
                      {
                        affiliate.totalSales
                      }
                    </td>

                    <td className="p-4">
                      Rp{" "}
                      {Number(
                        affiliate.totalEarnings
                      ).toLocaleString()}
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