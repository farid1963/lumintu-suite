"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

export default function EditProductPage() {
  const params = useParams();
  const router = useRouter();

  const [loading, setLoading] =
    useState(true);

  const [saving, setSaving] =
    useState(false);

  const [uploading, setUploading] =
    useState(false);

  const [form, setForm] = useState({
    title: "",
    slug: "",
    shortDescription: "",
    description: "",
    category: "youtube",
    price: 0,
    image: "",
    demoUrl: "",
    downloadFile: "",
  });

  useEffect(() => {
    loadProduct();
  }, []);

  async function loadProduct() {
    try {
      const res = await fetch(
        `/api/products/${params.id}`
      );

      const product =
        await res.json();

      setForm({
        title:
          product.title || "",
        slug:
          product.slug || "",
        shortDescription:
          product.shortDescription ||
          "",
        description:
          product.description ||
          "",
        category:
          product.category ||
          "youtube",
        price:
          product.price || 0,
        image:
          product.image || "",
        demoUrl:
          product.demoUrl || "",
        downloadFile:
          product.downloadFile ||
          "",
      });
    } catch (error) {
      console.error(error);

      alert(
        "Gagal memuat produk"
      );
    } finally {
      setLoading(false);
    }
  }

  async function uploadFile(
    file: File,
    type: "image" | "product"
  ) {
    try {
      setUploading(true);

      const data =
        new FormData();

      data.append("file", file);

      const res = await fetch(
        "/api/upload",
        {
          method: "POST",
          body: data,
        }
      );

      const result =
        await res.json();

      if (!result.success) {
        throw new Error(
          "Upload gagal"
        );
      }

      if (type === "image") {
        setForm((prev) => ({
          ...prev,
          image: result.path,
        }));
      }

      if (type === "product") {
        setForm((prev) => ({
          ...prev,
          downloadFile:
            result.path,
        }));
      }
    } catch (error) {
      console.error(error);

      alert("Upload gagal");
    } finally {
      setUploading(false);
    }
  }

  async function updateProduct() {
    try {
      setSaving(true);

      const res = await fetch(
        `/api/products/${params.id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify(
            form
          ),
        }
      );

      if (!res.ok) {
        throw new Error(
          "Update gagal"
        );
      }

      router.push(
        "/admin/products"
      );
    } catch (error) {
      console.error(error);

      alert(
        "Gagal update produk"
      );
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <div className="py-10">
        Loading...
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl py-10">
      <h1 className="mb-8 text-4xl font-black">
        Edit Product
      </h1>

      <div className="space-y-6 rounded-3xl border bg-white p-8">

        <input
          value={form.title}
          placeholder="Product Name"
          className="w-full rounded-xl border p-3"
          onChange={(e) =>
            setForm({
              ...form,
              title:
                e.target.value,
            })
          }
        />

        <input
          value={form.slug}
          placeholder="Slug"
          className="w-full rounded-xl border p-3"
          onChange={(e) =>
            setForm({
              ...form,
              slug:
                e.target.value,
            })
          }
        />

        <input
          value={
            form.shortDescription
          }
          placeholder="Short Description"
          className="w-full rounded-xl border p-3"
          onChange={(e) =>
            setForm({
              ...form,
              shortDescription:
                e.target.value,
            })
          }
        />

        <textarea
          rows={6}
          value={form.description}
          placeholder="Description"
          className="w-full rounded-xl border p-3"
          onChange={(e) =>
            setForm({
              ...form,
              description:
                e.target.value,
            })
          }
        />

        <select
          value={form.category}
          className="w-full rounded-xl border p-3"
          onChange={(e) =>
            setForm({
              ...form,
              category:
                e.target.value,
            })
          }
        >
          <option value="youtube">
            YouTube
          </option>
          <option value="seo">
            SEO
          </option>
          <option value="tiktok">
            TikTok
          </option>
          <option value="instagram">
            Instagram
          </option>
          <option value="automation">
            Automation
          </option>
          <option value="ai">
            AI Tools
          </option>
        </select>

        <input
          type="number"
          value={form.price}
          placeholder="Price"
          className="w-full rounded-xl border p-3"
          onChange={(e) =>
            setForm({
              ...form,
              price: Number(
                e.target.value
              ),
            })
          }
        />

        <div className="space-y-3">
          <label className="font-semibold">
            Thumbnail
          </label>

          <input
            type="file"
            accept="image/*"
            className="w-full rounded-xl border p-3"
            onChange={(e) => {
              const file =
                e.target.files?.[0];

              if (file) {
                uploadFile(
                  file,
                  "image"
                );
              }
            }}
          />

          {form.image && (
            <img
              src={form.image}
              alt="Thumbnail"
              className="h-48 rounded-2xl border object-cover"
            />
          )}
        </div>

        <div className="space-y-3">
          <label className="font-semibold">
            Product File
          </label>

          <input
            type="file"
            className="w-full rounded-xl border p-3"
            onChange={(e) => {
              const file =
                e.target.files?.[0];

              if (file) {
                uploadFile(
                  file,
                  "product"
                );
              }
            }}
          />

          {form.downloadFile && (
            <div className="rounded-xl border border-green-200 bg-green-50 p-3 text-sm text-green-700">
              Current File:
              {" "}
              {form.downloadFile}
            </div>
          )}
        </div>

        <input
          value={form.demoUrl}
          placeholder="Demo URL"
          className="w-full rounded-xl border p-3"
          onChange={(e) =>
            setForm({
              ...form,
              demoUrl:
                e.target.value,
            })
          }
        />

        <button
          onClick={
            updateProduct
          }
          disabled={
            saving ||
            uploading
          }
          className="rounded-2xl bg-purple-600 px-8 py-4 font-bold text-white"
        >
          {saving
            ? "Updating..."
            : "Update Product"}
        </button>

      </div>
    </div>
  );
}