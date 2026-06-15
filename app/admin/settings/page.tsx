"use client";

import { useEffect, useState } from "react";

interface DashboardStats {
  totalProducts: number;
  totalOrders: number;
  totalMembers: number;
  totalDownloads: number;
  totalAffiliates: number;

  revenue: number;
  affiliateEarnings: number;

  recentOrders: any[];
  topProducts: any[];
}

export default function AdminDashboardPage() {
  const [loading, setLoading] =
    useState(true);

  const [stats, setStats] =
    useState<DashboardStats>({
      totalProducts: 0,
      totalOrders: 0,
      totalMembers: 0,
      totalDownloads: 0,
      totalAffiliates: 0,

      revenue: 0,
      affiliateEarnings: 0,

      recentOrders: [],
      topProducts: [],
    });

  useEffect(() => {
    loadDashboard();
  }, []);

  async function loadDashboard() {
    try {
      const res = await fetch(
        "/api/admin/dashboard",
        {
          cache: "no-store",
        }
      );

      const data =
        await res.json();

      setStats(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <div className="rounded-3xl border bg-white p-10 text-center">
        Loading dashboard...
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-black">
          Dashboard
        </h1>

        <p className="mt-2 text-slate-500">
          LUMINTU Platform Overview
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-4 xl:grid-cols-4">
        <div className="rounded-3xl border bg-white p-6">
          <div className="text-sm text-slate-500">
            Revenue
          </div>

          <div className="mt-2 text-3xl font-black text-green-600">
            Rp{" "}
            {stats.revenue.toLocaleString(
              "id-ID"
            )}
          </div>
        </div>

        <div className="rounded-3xl border bg-white p-6">
          <div className="text-sm text-slate-500">
            Orders
          </div>

          <div className="mt-2 text-3xl font-black">
            {stats.totalOrders}
          </div>
        </div>

        <div className="rounded-3xl border bg-white p-6">
          <div className="text-sm text-slate-500">
            Products
          </div>

          <div className="mt-2 text-3xl font-black">
            {stats.totalProducts}
          </div>
        </div>

        <div className="rounded-3xl border bg-white p-6">
          <div className="text-sm text-slate-500">
            Members
          </div>

          <div className="mt-2 text-3xl font-black">
            {stats.totalMembers}
          </div>
        </div>

        <div className="rounded-3xl border bg-white p-6">
          <div className="text-sm text-slate-500">
            Downloads
          </div>

          <div className="mt-2 text-3xl font-black">
            {stats.totalDownloads}
          </div>
        </div>

        <div className="rounded-3xl border bg-white p-6">
          <div className="text-sm text-slate-500">
            Affiliates
          </div>

          <div className="mt-2 text-3xl font-black">
            {stats.totalAffiliates}
          </div>
        </div>

        <div className="rounded-3xl border bg-white p-6">
          <div className="text-sm text-slate-500">
            Affiliate Earnings
          </div>

          <div className="mt-2 text-3xl font-black text-purple-600">
            Rp{" "}
            {stats.affiliateEarnings.toLocaleString(
              "id-ID"
            )}
          </div>
        </div>

        <div className="rounded-3xl border bg-white p-6">
          <div className="text-sm text-slate-500">
            System
          </div>

          <div className="mt-2 text-3xl font-black text-green-600">
            Online
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-3xl border bg-white p-6">
          <h2 className="mb-4 text-xl font-bold">
            Recent Orders
          </h2>

          <div className="space-y-3">
            {stats.recentOrders.length ===
            0 ? (
              <div className="text-slate-500">
                No orders found
              </div>
            ) : (
              stats.recentOrders.map(
                (
                  order: any
                ) => (
                  <div
                    key={
                      order.id
                    }
                    className="flex items-center justify-between rounded-2xl border p-4"
                  >
                    <div>
                      <div className="font-semibold">
                        {
                          order.customerName
                        }
                      </div>

                      <div className="text-sm text-slate-500">
                        {
                          order.customerEmail
                        }
                      </div>
                    </div>

                    <div className="font-bold">
                      Rp{" "}
                      {Number(
                        order.total
                      ).toLocaleString(
                        "id-ID"
                      )}
                    </div>
                  </div>
                )
              )
            )}
          </div>
        </div>

        <div className="rounded-3xl border bg-white p-6">
          <h2 className="mb-4 text-xl font-bold">
            Top Products
          </h2>

          <div className="space-y-3">
            {stats.topProducts.length ===
            0 ? (
              <div className="text-slate-500">
                No products found
              </div>
            ) : (
              stats.topProducts.map(
                (
                  product: any
                ) => (
                  <div
                    key={
                      product.id
                    }
                    className="flex items-center justify-between rounded-2xl border p-4"
                  >
                    <div className="font-semibold">
                      {
                        product.title
                      }
                    </div>

                    <div className="text-sm text-slate-500">
                      {
                        product.totalSales
                      }{" "}
                      sales
                    </div>
                  </div>
                )
              )
            )}
          </div>
        </div>
      </div>
    </div>
  );
}