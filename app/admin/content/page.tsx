"use client";

import { useEffect, useState } from "react";

interface ContentPage {
  id: number;
  title: string;
  slug: string;
  status: string;
  seoTitle: string;
  createdAt: string;
}

export default function ContentPageAdmin() {
  const [pages, setPages] =
    useState<ContentPage[]>([]);

  const [title, setTitle] =
    useState("");

  const [loading, setLoading] =
    useState(true);

  const [saving, setSaving] =
    useState(false);

  useEffect(() => {
    loadPages();
  }, []);

  async function loadPages() {
    try {
      const res = await fetch(
        "/api/admin/content",
        {
          cache: "no-store",
        }
      );

      const data =
        await res.json();

      setPages(
        data.pages || []
      );
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  async function createPage() {
    if (!title.trim()) return;

    try {
      setSaving(true);

      await fetch(
        "/api/admin/content",
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify({
            title,
          }),
        }
      );

      setTitle("");

      await loadPages();
    } catch (error) {
      console.error(error);
    } finally {
      setSaving(false);
    }
  }

  async function deletePage(
    id: number
  ) {
    if (
      !confirm(
        "Delete page?"
      )
    ) {
      return;
    }

    await fetch(
      `/api/admin/content?id=${id}`,
      {
        method: "DELETE",
      }
    );

    await loadPages();
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-black">
          Content Engine
        </h1>

        <p className="mt-2 text-slate-500">
          Pages, Blog & Landing Pages
        </p>
      </div>

      <div className="rounded-3xl border bg-white p-6">
        <h2 className="mb-4 text-xl font-bold">
          Create Page
        </h2>

        <div className="flex gap-3">
          <input
            value={title}
            onChange={(e) =>
              setTitle(
                e.target.value
              )
            }
            placeholder="Page Title"
            className="flex-1 rounded-2xl border p-3"
          />

          <button
            onClick={createPage}
            disabled={saving}
            className="rounded-2xl bg-purple-600 px-6 py-3 font-bold text-white"
          >
            {saving
              ? "Saving..."
              : "Create"}
          </button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-3xl border bg-white p-6">
          <div className="text-sm text-slate-500">
            Pages
          </div>

          <div className="mt-2 text-3xl font-black">
            {pages.length}
          </div>
        </div>

        <div className="rounded-3xl border bg-white p-6">
          <div className="text-sm text-slate-500">
            Published
          </div>

          <div className="mt-2 text-3xl font-black">
            {
              pages.filter(
                (page) =>
                  page.status ===
                  "published"
              ).length
            }
          </div>
        </div>

        <div className="rounded-3xl border bg-white p-6">
          <div className="text-sm text-slate-500">
            Drafts
          </div>

          <div className="mt-2 text-3xl font-black">
            {
              pages.filter(
                (page) =>
                  page.status ===
                  "draft"
              ).length
            }
          </div>
        </div>
      </div>

      <div className="overflow-hidden rounded-3xl border bg-white">
        <table className="w-full">
          <thead>
            <tr className="border-b bg-slate-50">
              <th className="p-4 text-left">
                Title
              </th>

              <th className="p-4 text-left">
                Slug
              </th>

              <th className="p-4 text-left">
                Status
              </th>

              <th className="p-4 text-left">
                Created
              </th>

              <th className="p-4 text-left">
                Action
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
            ) : pages.length ===
              0 ? (
              <tr>
                <td
                  colSpan={5}
                  className="p-8 text-center"
                >
                  No pages found
                </td>
              </tr>
            ) : (
              pages.map((page) => (
                <tr
                  key={page.id}
                  className="border-b"
                >
                  <td className="p-4 font-medium">
                    {page.title}
                  </td>

                  <td className="p-4">
                    {page.slug}
                  </td>

                  <td className="p-4">
                    {page.status}
                  </td>

                  <td className="p-4">
                    {new Date(
                      page.createdAt
                    ).toLocaleDateString(
                      "id-ID"
                    )}
                  </td>

                  <td className="p-4">
                    <button
                      onClick={() =>
                        deletePage(
                          page.id
                        )
                      }
                      className="rounded-xl bg-red-500 px-4 py-2 text-white"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}