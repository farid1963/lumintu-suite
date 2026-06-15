"use client";

import { useEffect, useState } from "react";

interface Category {
  id: number;
  name: string;
  slug: string;
  createdAt: string;
}

export default function CategoriesPage() {
  const [categories, setCategories] =
    useState<Category[]>([]);

  const [name, setName] =
    useState("");

  const [loading, setLoading] =
    useState(true);

  const [saving, setSaving] =
    useState(false);

  useEffect(() => {
    loadCategories();
  }, []);

  async function loadCategories() {
    try {
      const res = await fetch(
        "/api/admin/categories",
        {
          cache: "no-store",
        }
      );

      const data =
        await res.json();

      setCategories(
        data.categories || []
      );
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  async function createCategory() {
    if (!name.trim()) return;

    try {
      setSaving(true);

      await fetch(
        "/api/admin/categories",
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify({
            name,
          }),
        }
      );

      setName("");

      await loadCategories();
    } catch (error) {
      console.error(error);
    } finally {
      setSaving(false);
    }
  }

  async function deleteCategory(
    id: number
  ) {
    if (
      !confirm(
        "Delete category?"
      )
    ) {
      return;
    }

    try {
      await fetch(
        `/api/admin/categories?id=${id}`,
        {
          method: "DELETE",
        }
      );

      await loadCategories();
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-black">
          Categories
        </h1>

        <p className="mt-2 text-slate-500">
          Manage product categories
        </p>
      </div>

      <div className="rounded-3xl border bg-white p-6">
        <h2 className="mb-4 text-xl font-bold">
          Create Category
        </h2>

        <div className="flex gap-3">
          <input
            value={name}
            onChange={(e) =>
              setName(
                e.target.value
              )
            }
            placeholder="Category Name"
            className="flex-1 rounded-2xl border p-3"
          />

          <button
            onClick={
              createCategory
            }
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
            Categories
          </div>

          <div className="mt-2 text-3xl font-black">
            {
              categories.length
            }
          </div>
        </div>

        <div className="rounded-3xl border bg-white p-6">
          <div className="text-sm text-slate-500">
            Status
          </div>

          <div className="mt-2 text-3xl font-black text-green-600">
            Active
          </div>
        </div>

        <div className="rounded-3xl border bg-white p-6">
          <div className="text-sm text-slate-500">
            Database
          </div>

          <div className="mt-2 text-3xl font-black text-blue-600">
            Connected
          </div>
        </div>
      </div>

      <div className="overflow-hidden rounded-3xl border bg-white">
        <table className="w-full">
          <thead>
            <tr className="border-b bg-slate-50">
              <th className="p-4 text-left">
                ID
              </th>

              <th className="p-4 text-left">
                Name
              </th>

              <th className="p-4 text-left">
                Slug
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
            ) : categories.length ===
              0 ? (
              <tr>
                <td
                  colSpan={5}
                  className="p-8 text-center text-slate-500"
                >
                  No categories found
                </td>
              </tr>
            ) : (
              categories.map(
                (
                  category
                ) => (
                  <tr
                    key={
                      category.id
                    }
                    className="border-b"
                  >
                    <td className="p-4">
                      {
                        category.id
                      }
                    </td>

                    <td className="p-4 font-medium">
                      {
                        category.name
                      }
                    </td>

                    <td className="p-4">
                      {
                        category.slug
                      }
                    </td>

                    <td className="p-4">
                      {new Date(
                        category.createdAt
                      ).toLocaleDateString(
                        "id-ID"
                      )}
                    </td>

                    <td className="p-4">
                      <button
                        onClick={() =>
                          deleteCategory(
                            category.id
                          )
                        }
                        className="rounded-xl bg-red-500 px-4 py-2 text-white"
                      >
                        Delete
                      </button>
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