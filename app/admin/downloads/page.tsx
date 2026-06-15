"use client";

import { useEffect, useState } from "react";

interface Download {
  id: number;
  memberId: number;
  productId: number;
  downloadCount: number;
  lastDownloadAt: string | null;
  createdAt: string;
  memberName?: string;
  productTitle?: string;
}

export default function DownloadsPage() {
  const [downloads, setDownloads] =
    useState<Download[]>([]);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    loadDownloads();
  }, []);

  async function loadDownloads() {
    try {
      setLoading(true);

      const res = await fetch(
        "/api/admin/downloads",
        {
          cache: "no-store",
        }
      );

      const data =
        await res.json();

      setDownloads(
        data.downloads || []
      );
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  const totalDownloads =
    downloads.reduce(
      (
        total,
        item
      ) =>
        total +
        Number(
          item.downloadCount || 0
        ),
      0
    );

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-black">
          Downloads
        </h1>

        <p className="mt-2 text-slate-500">
          Monitor customer download activity
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <div className="rounded-3xl border bg-white p-6">
          <div className="text-sm text-slate-500">
            Total Records
          </div>

          <div className="mt-2 text-3xl font-black">
            {downloads.length}
          </div>
        </div>

        <div className="rounded-3xl border bg-white p-6">
          <div className="text-sm text-slate-500">
            Total Downloads
          </div>

          <div className="mt-2 text-3xl font-black">
            {totalDownloads}
          </div>
        </div>

        <div className="rounded-3xl border bg-white p-6">
          <div className="text-sm text-slate-500">
            Active Products
          </div>

          <div className="mt-2 text-3xl font-black">
            {
              new Set(
                downloads.map(
                  (
                    item
                  ) =>
                    item.productId
                )
              ).size
            }
          </div>
        </div>

        <div className="rounded-3xl border bg-white p-6">
          <div className="text-sm text-slate-500">
            Members
          </div>

          <div className="mt-2 text-3xl font-black">
            {
              new Set(
                downloads.map(
                  (
                    item
                  ) =>
                    item.memberId
                )
              ).size
            }
          </div>
        </div>
      </div>

      <div className="overflow-hidden rounded-3xl border bg-white">
        <table className="w-full">
          <thead>
            <tr className="border-b bg-slate-50">
              <th className="p-4 text-left">
                Member
              </th>

              <th className="p-4 text-left">
                Product
              </th>

              <th className="p-4 text-left">
                Downloads
              </th>

              <th className="p-4 text-left">
                Last Download
              </th>

              <th className="p-4 text-left">
                Created
              </th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td
                  colSpan={5}
                  className="p-8 text-center"
                >
                  Loading...
                </td>
              </tr>
            ) : downloads.length ===
              0 ? (
              <tr>
                <td
                  colSpan={5}
                  className="p-8 text-center text-slate-500"
                >
                  No downloads found
                </td>
              </tr>
            ) : (
              downloads.map(
                (
                  download
                ) => (
                  <tr
                    key={
                      download.id
                    }
                    className="border-b"
                  >
                    <td className="p-4">
                      {download.memberName ||
                        `Member #${download.memberId}`}
                    </td>

                    <td className="p-4">
                      {download.productTitle ||
                        `Product #${download.productId}`}
                    </td>

                    <td className="p-4 font-bold">
                      {
                        download.downloadCount
                      }
                    </td>

                    <td className="p-4">
                      {download.lastDownloadAt
                        ? new Date(
                            download.lastDownloadAt
                          ).toLocaleDateString(
                            "id-ID"
                          )
                        : "-"}
                    </td>

                    <td className="p-4">
                      {new Date(
                        download.createdAt
                      ).toLocaleDateString(
                        "id-ID"
                      )}
                    </td>
                  </tr>
                )
              )
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}