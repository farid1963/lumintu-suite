"use client";

import {
  useParams,
} from "next/navigation";
import {
  useEffect,
  useState,
} from "react";

export default function VendorDetailPage() {
  const params =
    useParams();

  const [vendor, setVendor] =
    useState<any>(null);

  const [products, setProducts] =
    useState<any[]>([]);

  const [loading, setLoading] =
    useState(true);

  async function loadData() {
    try {
      const response =
        await fetch(
          `/api/vendors/${params.id}`
        );

      const result =
        await response.json();

      if (result.success) {
        setVendor(
          result.vendor
        );

        setProducts(
          result.products
        );
      }
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  if (loading) {
    return (
      <div className="p-6">
        Loading...
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="bg-white border rounded-xl p-6 mb-6">
        <h1 className="text-3xl font-bold">
          {vendor?.name}
        </h1>

        <p className="text-gray-500">
          {vendor?.email}
        </p>
      </div>

      <div className="bg-white border rounded-xl overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b">
              <th className="p-4 text-left">
                Product
              </th>

              <th className="p-4 text-left">
                Price
              </th>

              <th className="p-4 text-left">
                Status
              </th>
            </tr>
          </thead>

          <tbody>
            {products.map(
              (product) => (
                <tr
                  key={
                    product.id
                  }
                  className="border-b"
                >
                  <td className="p-4">
                    {
                      product.title
                    }
                  </td>

                  <td className="p-4">
                    Rp{" "}
                    {Number(
                      product.price
                    ).toLocaleString()}
                  </td>

                  <td className="p-4">
                    {
                      product.status
                    }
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