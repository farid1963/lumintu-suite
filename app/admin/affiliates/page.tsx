"use client";

import { useEffect, useState } from "react";

interface Affiliate {
  id: number;
  memberId: number;
  code: string;
  commissionRate: number;
  totalClicks: number;
  totalSales: number;
  totalEarnings: number;
  status: string;
  createdAt: string;
  memberName?: string;
  memberEmail?: string;
}

export default function AffiliatesPage() {
  const [affiliates, setAffiliates] =
    useState<Affiliate[]>([]);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    loadAffiliates();
  }, []);

  async function loadAffiliates() {
    try {
      const res = await fetch(
        "/api/admin/affiliates",
        {
          cache: "no-store",
        }
      );

      const data =
        await res.json();

      setAffiliates(
        data.affiliates || []
      );
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  const totalEarnings =
    affiliates.reduce(
      (
        total,
        affiliate
      ) =>
        total +
        Number(
          affiliate.totalEarnings || 0
        ),
      0
    );

  const totalClicks =
    affiliates.reduce(
      (
        total,
        affiliate
      ) =>
        total +
        Number(
          affiliate.totalClicks || 0
        ),
      0
    );

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-black">
          Affiliates
        </h1>

        <p className="mt-2 text-slate-500">
          Manage affiliate partners
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <div className="rounded-3xl border bg-white p-6">
          <div className="text-sm text-slate-500">
            Affiliates
          </div>

          <div className="mt-2 text-3xl font-black">
            {affiliates.length}
          </div>
        </div>

        <div className="rounded-3xl border bg-white p-6">
          <div className="text-sm text-slate-500">
            Total Clicks
          </div>

          <div className="mt-2 text-3xl font-black">
            {totalClicks}
          </div>
        </div>

        <div className="rounded-3xl border bg-white p-6">
          <div className="text-sm text-slate-500">
            Total Sales
          </div>

          <div className="mt-2 text-3xl font-black">
            {affiliates.reduce(
              (
                total,
                affiliate
              ) =>
                total +
                Number(
                  affiliate.totalSales || 0
                ),
              0
            )}
          </div>
        </div>

        <div className="rounded-3xl border bg-white p-6">
          <div className="text-sm text-slate-500">
            Earnings
          </div>

          <div className="mt-2 text-3xl font-black">
            Rp{" "}
            {totalEarnings.toLocaleString(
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

              <th className="p-4 text-left">
                Status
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
            ) : affiliates.length ===
              0 ? (
              <tr>
                <td
                  colSpan={6}
                  className="p-8 text-center text-slate-500"
                >
                  No affiliates found
                </td>
              </tr>
            ) : (
              affiliates.map(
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
                      <div>
                        <div className="font-semibold">
                          {affiliate.memberName}
                        </div>

                        <div className="text-xs text-slate-500">
                          {affiliate.memberEmail}
                        </div>
                      </div>
                    </td>

                    <td className="p-4 font-mono">
                      {affiliate.code}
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
                      ).toLocaleString(
                        "id-ID"
                      )}
                    </td>

                    <td className="p-4">
                      <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                        {
                          affiliate.status
                        }
                      </span>
                    </td>
                  </tr>
                )
              )
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}