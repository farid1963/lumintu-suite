"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

interface Order {
  id: number;

  customerName: string;
  customerEmail: string;

  total: number;

  status: string;

  paymentType?: string;

  createdAt?: string;
}

export default function OrdersPage() {
  const [loading, setLoading] =
    useState(true);

  const [orders, setOrders] =
    useState<Order[]>([]);

  const [search, setSearch] =
    useState("");

  async function loadOrders() {
    try {
      setLoading(true);

      const response =
        await fetch("/api/orders");

      const result =
        await response.json();

      if (result.success) {
        setOrders(
          result.orders || []
        );
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadOrders();
  }, []);

  const filtered =
    orders.filter(
      (order) => {
        const keyword =
          search.toLowerCase();

        return (
          order.customerName
            ?.toLowerCase()
            .includes(
              keyword
            ) ||
          order.customerEmail
            ?.toLowerCase()
            .includes(
              keyword
            )
        );
      }
    );

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold">
            Orders
          </h1>

          <p className="text-gray-500">
            Order Management
          </p>
        </div>

        <button
          onClick={loadOrders}
          className="border rounded-xl px-4 py-3"
        >
          Refresh
        </button>
      </div>

      <div className="bg-white border rounded-xl p-5 mb-6">
        <input
          className="w-full border rounded-lg p-3"
          placeholder="Search orders..."
          value={search}
          onChange={(e) =>
            setSearch(
              e.target.value
            )
          }
        />
      </div>

      <div className="bg-white border rounded-xl overflow-hidden">
        {loading ? (
          <div className="p-10 text-center">
            Loading Orders...
          </div>
        ) : filtered.length ===
          0 ? (
          <div className="p-10 text-center">
            No Orders Found
          </div>
        ) : (
          <table className="w-full">
            <thead>
              <tr className="border-b bg-gray-50">
                <th className="p-4 text-left">
                  Order ID
                </th>

                <th className="p-4 text-left">
                  Customer
                </th>

                <th className="p-4 text-left">
                  Total
                </th>

                <th className="p-4 text-left">
                  Status
                </th>

                <th className="p-4 text-left">
                  Payment
                </th>

                <th className="p-4 text-right">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody>
              {filtered.map(
                (order) => (
                  <tr
                    key={order.id}
                    className="border-b"
                  >
                    <td className="p-4">
                      #{order.id}
                    </td>

                    <td className="p-4">
                      <div>
                        <p>
                          {
                            order.customerName
                          }
                        </p>

                        <p className="text-sm text-gray-500">
                          {
                            order.customerEmail
                          }
                        </p>
                      </div>
                    </td>

                    <td className="p-4">
                      Rp{" "}
                      {Number(
                        order.total
                      ).toLocaleString()}
                    </td>

                    <td className="p-4">
                      <span className="px-3 py-1 rounded-full bg-gray-100 text-xs">
                        {
                          order.status
                        }
                      </span>
                    </td>

                    <td className="p-4">
                      {order.paymentType ||
                        "-"}
                    </td>

                    <td className="p-4 text-right">
                      <Link
                        href={`/dashboard/orders/${order.id}`}
                        className="border rounded-lg px-3 py-2"
                      >
                        View
                      </Link>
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