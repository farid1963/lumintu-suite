"use client";

import Link from "next/link";
import {
  useEffect,
  useState,
} from "react";

export default function VendorsPage() {
  const [vendors, setVendors] =
    useState<any[]>([]);

  const [loading, setLoading] =
    useState(true);

  async function loadData() {
    try {
      const response =
        await fetch(
          "/api/vendors"
        );

      const result =
        await response.json();

      if (result.success) {
        setVendors(
          result.vendors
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
          Vendors
        </h1>

        <p className="text-gray-500">
          Vendor Marketplace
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
                  Vendor
                </th>

                <th className="p-4 text-left">
                  Email
                </th>

                <th className="p-4 text-left">
                  Products
                </th>

                <th className="p-4 text-right">
                  Action
                </th>
              </tr>
            </thead>

            <tbody>
              {vendors.map(
                (vendor) => (
                  <tr
                    key={
                      vendor.id
                    }
                    className="border-b"
                  >
                    <td className="p-4">
                      {
                        vendor.name
                      }
                    </td>

                    <td className="p-4">
                      {
                        vendor.email
                      }
                    </td>

                    <td className="p-4">
                      {
                        vendor.totalProducts
                      }
                    </td>

                    <td className="p-4 text-right">
                      <Link
                        href={`/dashboard/vendors/${vendor.id}`}
                        className="border px-3 py-2 rounded-lg"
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