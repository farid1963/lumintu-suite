"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function NewProductPage() {
  const router = useRouter();

  const [saving, setSaving] =
    useState(false);

  const [form, setForm] =
    useState({
      title: "",
      slug: "",
      shortDescription: "",
      description: "",
      category: "",
      price: 0,

      sku: "",

      stock: 999,

      status: "draft",

      featured: 0,

      productType:
        "digital",

      thumbnail: "",

      seoTitle: "",
      seoDescription: "",

      demoUrl: "",

      downloadLimit: 0,
    });

  function updateField(
    field: string,
    value: any
  ) {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  }

  function generateSlug(
    value: string
  ) {
    return value
      .toLowerCase()
      .replace(
        /[^a-z0-9]+/g,
        "-"
      )
      .replace(
        /(^-|-$)/g,
        ""
      );
  }

  async function saveProduct() {
    try {
      setSaving(true);

      const response =
        await fetch(
          "/api/products",
          {
            method: "POST",
            headers: {
              "Content-Type":
                "application/json",
            },
            body: JSON.stringify(
              form
            ),
          }
        );

      const result =
        await response.json();

      if (!result.success) {
        alert(
          result.message ||
            "Failed create product"
        );

        return;
      }

      alert(
        "Product created successfully"
      );

      router.push(
        "/admin/products"
      );
    } catch {
      alert(
        "Failed create product"
      );
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="mx-auto max-w-6xl space-y-8">
      <div>
        <h1 className="text-4xl font-black">
          Create Product
        </h1>

        <p className="mt-2 text-slate-500">
          Product Editor V2
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <div className="rounded-3xl border bg-white p-6">
            <h2 className="mb-6 text-xl font-bold">
              General
            </h2>

            <div className="space-y-4">
              <input
                value={form.title}
                onChange={(e) => {
                  updateField(
                    "title",
                    e.target.value
                  );

                  updateField(
                    "slug",
                    generateSlug(
                      e.target.value
                    )
                  );
                }}
                placeholder="Product Title"
                className="w-full rounded-2xl border p-3"
              />

              <input
                value={form.slug}
                onChange={(e) =>
                  updateField(
                    "slug",
                    e.target.value
                  )
                }
                placeholder="Slug"
                className="w-full rounded-2xl border p-3"
              />

              <textarea
                value={
                  form.shortDescription
                }
                onChange={(e) =>
                  updateField(
                    "shortDescription",
                    e.target.value
                  )
                }
                rows={3}
                placeholder="Short Description"
                className="w-full rounded-2xl border p-3"
              />

              <textarea
                value={
                  form.description
                }
                onChange={(e) =>
                  updateField(
                    "description",
                    e.target.value
                  )
                }
                rows={8}
                placeholder="Full Description"
                className="w-full rounded-2xl border p-3"
              />
            </div>
          </div>

          <div className="rounded-3xl border bg-white p-6">
            <h2 className="mb-6 text-xl font-bold">
              Pricing
            </h2>

            <div className="grid gap-4 md:grid-cols-2">
              <input
                value={form.price}
                onChange={(e) =>
                  updateField(
                    "price",
                    Number(
                      e.target.value
                    )
                  )
                }
                type="number"
                placeholder="Price"
                className="rounded-2xl border p-3"
              />

              <input
                value={form.stock}
                onChange={(e) =>
                  updateField(
                    "stock",
                    Number(
                      e.target.value
                    )
                  )
                }
                type="number"
                placeholder="Stock"
                className="rounded-2xl border p-3"
              />
            </div>
          </div>

          <div className="rounded-3xl border bg-white p-6">
            <h2 className="mb-6 text-xl font-bold">
              SEO
            </h2>

            <div className="space-y-4">
              <input
                value={
                  form.seoTitle
                }
                onChange={(e) =>
                  updateField(
                    "seoTitle",
                    e.target.value
                  )
                }
                placeholder="SEO Title"
                className="w-full rounded-2xl border p-3"
              />

              <textarea
                value={
                  form.seoDescription
                }
                onChange={(e) =>
                  updateField(
                    "seoDescription",
                    e.target.value
                  )
                }
                rows={4}
                placeholder="SEO Description"
                className="w-full rounded-2xl border p-3"
              />
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-3xl border bg-white p-6">
            <h2 className="mb-6 text-xl font-bold">
              Product Settings
            </h2>

            <div className="space-y-4">
              <input
                value={form.sku}
                onChange={(e) =>
                  updateField(
                    "sku",
                    e.target.value
                  )
                }
                placeholder="SKU"
                className="w-full rounded-2xl border p-3"
              />

              <input
                value={
                  form.category
                }
                onChange={(e) =>
                  updateField(
                    "category",
                    e.target.value
                  )
                }
                placeholder="Category"
                className="w-full rounded-2xl border p-3"
              />

              <select
                value={
                  form.productType
                }
                onChange={(e) =>
                  updateField(
                    "productType",
                    e.target.value
                  )
                }
                className="w-full rounded-2xl border p-3"
              >
                <option value="digital">
                  Digital
                </option>

                <option value="physical">
                  Physical
                </option>

                <option value="service">
                  Service
                </option>

                <option value="subscription">
                  Subscription
                </option>
              </select>

              <select
                value={
                  form.status
                }
                onChange={(e) =>
                  updateField(
                    "status",
                    e.target.value
                  )
                }
                className="w-full rounded-2xl border p-3"
              >
                <option value="draft">
                  Draft
                </option>

                <option value="published">
                  Published
                </option>
              </select>

              <input
                value={
                  form.thumbnail
                }
                onChange={(e) =>
                  updateField(
                    "thumbnail",
                    e.target.value
                  )
                }
                placeholder="Thumbnail URL"
                className="w-full rounded-2xl border p-3"
              />

              <input
                value={
                  form.demoUrl
                }
                onChange={(e) =>
                  updateField(
                    "demoUrl",
                    e.target.value
                  )
                }
                placeholder="Demo URL"
                className="w-full rounded-2xl border p-3"
              />

              <input
                value={
                  form.downloadLimit
                }
                onChange={(e) =>
                  updateField(
                    "downloadLimit",
                    Number(
                      e.target.value
                    )
                  )
                }
                type="number"
                placeholder="Download Limit"
                className="w-full rounded-2xl border p-3"
              />
            </div>
          </div>

          <button
            onClick={
              saveProduct
            }
            disabled={saving}
            className="w-full rounded-2xl bg-violet-600 px-6 py-4 font-bold text-white"
          >
            {saving
              ? "Saving..."
              : "Save Product"}
          </button>
        </div>
      </div>
    </div>
  );
}