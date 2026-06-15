"use client";

import { useEffect, useState } from "react";

interface Order {
  id: number;
  customerName: string;
  customerEmail: string;
  total: number;
  status: string;
  createdAt: string;
}

export default function OrdersPage() {
  const [orders, setOrders] =
    useState<Order[]>([]);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    loadOrders();
  }, []);

  async function loadOrders() {
    try {
      setLoading(true);

      const res = await fetch(
        "/api/orders",
        {
          cache: "no-store",
        }
      );

      const data =
        await res.json();

      if (Array.isArray(data)) {
        setOrders(data);
      } else {
        setOrders([]);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  const totalRevenue = orders
    .filter(
      (order) =>
        order.status === "paid"
    )
    .reduce(
      (
        total,
        order
      ) => total + Number(order.total),
      0
    );

  const pendingOrders =
    orders.filter(
      (order) =>
        order.status === "pending"
    ).length;

  const paidOrders =
    orders.filter(
      (order) =>
        order.status === "paid"
    ).length;

  const cancelledOrders =
    orders.filter(
      (order) =>
        order.status ===
        "cancelled"
    ).length;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-black">
          Orders
        </h1>

        <p className="mt-2 text-slate-500">
          Manage customer orders
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <div className="rounded-3xl border bg-white p-6">
          <div className="text-sm text-slate-500">
            Revenue
          </div>

          <div className="mt-2 text-3xl font-black">
            Rp{" "}
            {totalRevenue.toLocaleString(
              "id-ID"
            )}
          </div>
        </div>

        <div className="rounded-3xl border bg-white p-6">
          <div className="text-sm text-slate-500">
            Pending
          </div>

          <div className="mt-2 text-3xl font-black">
            {pendingOrders}
          </div>
        </div>

        <div className="rounded-3xl border bg-white p-6">
          <div className="text-sm text-slate-500">
            Paid
          </div>

          <div className="mt-2 text-3xl font-black">
            {paidOrders}
          </div>
        </div>

        <div className="rounded-3xl border bg-white p-6">
          <div className="text-sm text-slate-500">
            Cancelled
          </div>

          <div className="mt-2 text-3xl font-black">
            {cancelledOrders}
          </div>
        </div>
      </div>

      <div className="overflow-hidden rounded-3xl border bg-white">
        <table className="w-full">
          <thead>
            <tr className="border-b bg-slate-50">
              <th className="p-4 text-left">
                ID
              </th>

              <th className="p-4 text-left">
                Customer
              </th>

              <th className="p-4 text-left">
                Email
              </th>

              <th className="p-4 text-left">
                Total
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
            ) : orders.length ===
              0 ? (
              <tr>
                <td
                  colSpan={6}
                  className="p-8 text-center text-slate-500"
                >
                  No orders found
                </td>
              </tr>
            ) : (
              orders.map((order) => (
                <tr
                  key={order.id}
                  className="border-b"
                >
                  <td className="p-4">
                    #{order.id}
                  </td>

                  <td className="p-4 font-medium">
                    {
                      order.customerName
                    }
                  </td>

                  <td className="p-4">
                    {
                      order.customerEmail
                    }
                  </td>

                  <td className="p-4">
                    Rp{" "}
                    {Number(
                      order.total
                    ).toLocaleString(
                      "id-ID"
                    )}
                  </td>

                  <td className="p-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        order.status ===
                        "paid"
                          ? "bg-green-100 text-green-700"
                          : order.status ===
                            "pending"
                          ? "bg-yellow-100 text-yellow-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {
                        order.status
                      }
                    </span>
                  </td>

                  <td className="p-4">
                    {new Date(
                      order.createdAt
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