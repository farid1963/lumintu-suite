"use client";

import {
  useEffect,
  useState,
} from "react";

export default function VendorWithdrawPage() {
  const [vendors, setVendors] =
    useState<any[]>([]);

  useEffect(() => {
    fetch(
      "/api/vendor-withdraws"
    )
      .then((r) =>
        r.json()
      )
      .then((r) =>
        setVendors(
          r.vendors || []
        )
      );
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-8">
        Vendor Payouts
      </h1>

      <div className="bg-white border rounded-xl overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b">
              <th className="p-4">
                Vendor
              </th>
              <th className="p-4">
                Email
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
                </tr>
              )
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}