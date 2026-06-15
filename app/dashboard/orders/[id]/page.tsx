"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

export default function OrderDetailPage() {
  const params = useParams();

  const [loading, setLoading] =
    useState(true);

  const [order, setOrder] =
    useState<any>(null);

  async function loadOrder() {
    try {
      const response =
        await fetch(
          `/api/orders/${params.id}`
        );

      const result =
        await response.json();

      if (result.success) {
        setOrder(
          result.order
        );
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  async function updateStatus(
    status: string
  ) {
    await fetch(
      `/api/orders/${params.id}`,
      {
        method: "PUT",
        headers: {
          "Content-Type":
            "application/json",
        },
        body: JSON.stringify({
          status,
        }),
      }
    );

    loadOrder();
  }

  useEffect(() => {
    loadOrder();
  }, []);

  if (loading) {
    return (
      <div className="p-6">
        Loading...
      </div>
    );
  }

  if (!order) {
    return (
      <div className="p-6">
        Order not found
      </div>
    );
  }

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="flex justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold">
            Order #{order.id}
          </h1>

          <p className="text-gray-500">
            {
              order.customerEmail
            }
          </p>
        </div>

        <select
          value={
            order.status
          }
          onChange={(e) =>
            updateStatus(
              e.target.value
            )
          }
          className="border rounded-lg px-4"
        >
          <option value="pending">
            Pending
          </option>

          <option value="paid">
            Paid
          </option>

          <option value="completed">
            Completed
          </option>

          <option value="cancelled">
            Cancelled
          </option>
        </select>
      </div>

      <div className="bg-white border rounded-xl p-5 mb-6">
        <h2 className="font-semibold mb-4">
          Customer
        </h2>

        <p>
          {
            order.customerName
          }
        </p>

        <p className="text-gray-500">
          {
            order.customerEmail
          }
        </p>
      </div>

      <div className="bg-white border rounded-xl overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b bg-gray-50">
              <th className="p-4 text-left">
                Product
              </th>

              <th className="p-4 text-left">
                Price
              </th>
            </tr>
          </thead>

          <tbody>
            {order.items?.map(
              (
                item: any
              ) => (
                <tr
                  key={
                    item.id
                  }
                  className="border-b"
                >
                  <td className="p-4">
                    {
                      item.productTitle
                    }
                  </td>

                  <td className="p-4">
                    Rp{" "}
                    {Number(
                      item.price
                    ).toLocaleString()}
                  </td>
                </tr>
              )
            )}
          </tbody>
        </table>
      </div>

      <div className="mt-6 bg-white border rounded-xl p-5">
        <h2 className="font-semibold mb-3">
          Order Summary
        </h2>

        <p>
          Total: Rp{" "}
          {Number(
            order.total
          ).toLocaleString()}
        </p>

        <p>
          Payment:{" "}
          {order.paymentType ||
            "-"}
        </p>

        <p>
          Status:{" "}
          {order.status}
        </p>
      </div>
    </div>
  );
}