"use client";

import {
  useEffect,
  useState,
} from "react";

export default function AnalyticsPage() {
  const [data, setData] =
    useState<any>(null);

  useEffect(() => {
    fetch("/api/analytics")
      .then((r) =>
        r.json()
      )
      .then((r) =>
        setData(
          r.analytics
        )
      );
  }, []);

  if (!data)
    return (
      <div className="p-6">
        Loading...
      </div>
    );

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-8">
        Analytics
      </h1>

      <div className="grid md:grid-cols-4 gap-4">
        <div className="bg-white border rounded-xl p-5">
          <p>Products</p>
          <h2 className="text-3xl font-bold">
            {
              data.totalProducts
            }
          </h2>
        </div>

        <div className="bg-white border rounded-xl p-5">
          <p>Orders</p>
          <h2 className="text-3xl font-bold">
            {
              data.totalOrders
            }
          </h2>
        </div>

        <div className="bg-white border rounded-xl p-5">
          <p>Members</p>
          <h2 className="text-3xl font-bold">
            {
              data.totalMembers
            }
          </h2>
        </div>

        <div className="bg-white border rounded-xl p-5">
          <p>Revenue</p>
          <h2 className="text-3xl font-bold">
            Rp{" "}
            {Number(
              data.revenue
            ).toLocaleString()}
          </h2>
        </div>
      </div>
    </div>
  );
}