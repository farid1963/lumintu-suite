"use client";

import { useState } from "react";

export default function LicenseValidatePage() {
  const [licenseKey, setLicenseKey] =
    useState("");

  const [result, setResult] =
    useState<any>(null);

  async function validate() {
    const response =
      await fetch(
        "/api/licenses/validate",
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify({
            licenseKey,
          }),
        }
      );

    const data =
      await response.json();

    setResult(data);
  }

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">
        License Validation
      </h1>

      <div className="bg-white border rounded-xl p-6">
        <input
          value={licenseKey}
          onChange={(e) =>
            setLicenseKey(
              e.target.value
            )
          }
          placeholder="Enter License Key"
          className="w-full border rounded-lg p-3 mb-4"
        />

        <button
          onClick={validate}
          className="bg-black text-white px-5 py-3 rounded-lg"
        >
          Validate License
        </button>

        {result && (
          <div className="mt-6">
            <pre>
              {JSON.stringify(
                result,
                null,
                2
              )}
            </pre>
          </div>
        )}
      </div>
    </div>
  );
}