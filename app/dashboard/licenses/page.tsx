"use client";

import { useEffect, useState } from "react";

export default function LicensesPage() {
  const [licenses, setLicenses] =
    useState<any[]>([]);

  const [loading, setLoading] =
    useState(true);

  async function loadLicenses() {
    try {
      const response =
        await fetch(
          "/api/licenses"
        );

      const result =
        await response.json();

      if (result.success) {
        setLicenses(
          result.licenses
        );
      }
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadLicenses();
  }, []);

  return (
    <div className="p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">
          License Manager
        </h1>

        <p className="text-gray-500">
          Manage product licenses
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
                  License Key
                </th>

                <th className="p-4 text-left">
                  Product
                </th>

                <th className="p-4 text-left">
                  Member
                </th>

                <th className="p-4 text-left">
                  Status
                </th>
              </tr>
            </thead>

            <tbody>
              {licenses.map(
                (license) => (
                  <tr
                    key={
                      license.id
                    }
                    className="border-b"
                  >
                    <td className="p-4 font-mono">
                      {
                        license.licenseKey
                      }
                    </td>

                    <td className="p-4">
                      {
                        license.productTitle
                      }
                    </td>

                    <td className="p-4">
                      {
                        license.memberEmail
                      }
                    </td>

                    <td className="p-4">
                      <span className="border rounded-full px-3 py-1 text-xs">
                        {
                          license.status
                        }
                      </span>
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