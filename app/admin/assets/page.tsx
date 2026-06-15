"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type Asset = {
  id: number;
  filename: string;
  originalName: string;
  mimeType: string;
  size: number;
  category: string;
  url: string;
  createdAt: string;
};

function formatSize(bytes: number) {
  if (!bytes) return "0 B";

  const sizes = [
    "B",
    "KB",
    "MB",
    "GB",
  ];

  const i = Math.floor(
    Math.log(bytes) /
      Math.log(1024)
  );

  return (
    (
      bytes /
      Math.pow(1024, i)
    ).toFixed(2) +
    " " +
    sizes[i]
  );
}

export default function AssetsPage() {
  const [assets, setAssets] =
    useState<Asset[]>([]);

  const [loading, setLoading] =
    useState(true);

  const [search, setSearch] =
    useState("");

  async function loadAssets() {
    try {
      const response =
        await fetch(
          "/api/admin/assets/list"
        );

      const data =
        await response.json();

      setAssets(
        data.assets || []
      );
    } catch {
      setAssets([]);
    } finally {
      setLoading(false);
    }
  }

  async function deleteAsset(
    id: number
  ) {
    const confirmDelete =
      window.confirm(
        "Delete this asset?"
      );

    if (!confirmDelete) return;

    await fetch(
      "/api/admin/assets/delete",
      {
        method: "POST",
        headers: {
          "Content-Type":
            "application/json",
        },
        body: JSON.stringify({
          id,
        }),
      }
    );

    await loadAssets();
  }

  useEffect(() => {
    loadAssets();
  }, []);

  const filteredAssets =
    assets.filter((asset) =>
      asset.originalName
        ?.toLowerCase()
        .includes(
          search.toLowerCase()
        )
    );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-black">
            Asset Manager
          </h1>

          <p className="mt-2 text-slate-500">
            Manage images,
            videos, archives,
            documents and digital
            files.
          </p>
        </div>

        <Link
          href="/admin/assets/upload"
          className="rounded-xl bg-violet-600 px-5 py-3 font-medium text-white"
        >
          Upload Asset
        </Link>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <div className="rounded-2xl border bg-white p-5">
          <div className="text-3xl">
            📁
          </div>

          <div className="mt-3 text-sm text-slate-500">
            Total Assets
          </div>

          <div className="text-2xl font-black">
            {assets.length}
          </div>
        </div>

        <div className="rounded-2xl border bg-white p-5">
          <div className="text-3xl">
            🖼️
          </div>

          <div className="mt-3 text-sm text-slate-500">
            Images
          </div>

          <div className="text-2xl font-black">
            {
              assets.filter(
                (a) =>
                  a.category ===
                  "image"
              ).length
            }
          </div>
        </div>

        <div className="rounded-2xl border bg-white p-5">
          <div className="text-3xl">
            📦
          </div>

          <div className="mt-3 text-sm text-slate-500">
            Archives
          </div>

          <div className="text-2xl font-black">
            {
              assets.filter(
                (a) =>
                  a.category ===
                  "archive"
              ).length
            }
          </div>
        </div>

        <div className="rounded-2xl border bg-white p-5">
          <div className="text-3xl">
            🎥
          </div>

          <div className="mt-3 text-sm text-slate-500">
            Videos
          </div>

          <div className="text-2xl font-black">
            {
              assets.filter(
                (a) =>
                  a.category ===
                  "video"
              ).length
            }
          </div>
        </div>
      </div>

      <div className="rounded-2xl border bg-white p-4">
        <input
          value={search}
          onChange={(e) =>
            setSearch(
              e.target.value
            )
          }
          placeholder="Search assets..."
          className="w-full rounded-xl border p-3"
        />
      </div>

      <div className="overflow-hidden rounded-2xl border bg-white">
        <table className="w-full">
          <thead>
            <tr className="bg-slate-50 border-b">
              <th className="p-4 text-left">
                File
              </th>

              <th className="p-4 text-left">
                Type
              </th>

              <th className="p-4 text-left">
                Size
              </th>

              <th className="p-4 text-left">
                Uploaded
              </th>

              <th className="p-4 text-left">
                Actions
              </th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td
                  colSpan={5}
                  className="p-10 text-center"
                >
                  Loading...
                </td>
              </tr>
            ) : filteredAssets.length >
              0 ? (
              filteredAssets.map(
                (asset) => (
                  <tr
                    key={asset.id}
                    className="border-b"
                  >
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        {asset.mimeType?.startsWith(
                          "image/"
                        ) ? (
                          <img
                            src={
                              asset.url
                            }
                            alt=""
                            className="h-12 w-12 rounded-lg border object-cover"
                          />
                        ) : (
                          <div className="flex h-12 w-12 items-center justify-center rounded-lg border bg-slate-50">
                            📄
                          </div>
                        )}

                        <div>
                          <div className="font-medium">
                            {
                              asset.originalName
                            }
                          </div>

                          <div className="text-xs text-slate-500">
                            {
                              asset.category
                            }
                          </div>
                        </div>
                      </div>
                    </td>

                    <td className="p-4">
                      {
                        asset.mimeType
                      }
                    </td>

                    <td className="p-4">
                      {formatSize(
                        asset.size
                      )}
                    </td>

                    <td className="p-4">
                      {
                        asset.createdAt
                      }
                    </td>

                    <td className="p-4">
                      <div className="flex gap-2">
                        <a
                          href={
                            asset.url
                          }
                          target="_blank"
                          className="rounded-lg border px-3 py-1"
                        >
                          View
                        </a>

                        <button
                          onClick={() =>
                            navigator.clipboard.writeText(
                              window
                                .location
                                .origin +
                                asset.url
                            )
                          }
                          className="rounded-lg border px-3 py-1"
                        >
                          Copy URL
                        </button>

                        <button
                          onClick={() =>
                            deleteAsset(
                              asset.id
                            )
                          }
                          className="rounded-lg border px-3 py-1 text-red-600"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                )
              )
            ) : (
              <tr>
                <td
                  colSpan={5}
                  className="p-10 text-center text-slate-500"
                >
                  No assets found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}