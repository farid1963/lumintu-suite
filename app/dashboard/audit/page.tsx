"use client";

import {
  useEffect,
  useState,
} from "react";

export default function AuditPage() {
  const [logs, setLogs] =
    useState<any[]>([]);

  const [loading, setLoading] =
    useState(true);

  async function loadData() {
    try {
      const response =
        await fetch(
          "/api/audit"
        );

      const result =
        await response.json();

      if (result.success) {
        setLogs(
          result.logs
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
          Audit Logs
        </h1>

        <p className="text-gray-500">
          System activity tracking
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
              <tr className="border-b bg-gray-50">
                <th className="p-4 text-left">
                  User
                </th>

                <th className="p-4 text-left">
                  Action
                </th>

                <th className="p-4 text-left">
                  Entity
                </th>

                <th className="p-4 text-left">
                  Description
                </th>

                <th className="p-4 text-left">
                  Time
                </th>
              </tr>
            </thead>

            <tbody>
              {logs.map(
                (log) => (
                  <tr
                    key={
                      log.id
                    }
                    className="border-b"
                  >
                    <td className="p-4">
                      {log.email ||
                        "-"}
                    </td>

                    <td className="p-4 font-medium">
                      {
                        log.action
                      }
                    </td>

                    <td className="p-4">
                      {
                        log.entity
                      }
                    </td>

                    <td className="p-4">
                      {
                        log.description
                      }
                    </td>

                    <td className="p-4">
                      {
                        log.createdAt
                      }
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