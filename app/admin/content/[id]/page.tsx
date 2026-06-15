"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

export default function ContentEditorPage() {
  const params = useParams();

  const [loading, setLoading] =
    useState(true);

  const [saving, setSaving] =
    useState(false);

  const [form, setForm] =
    useState({
      title: "",
      slug: "",
      content: "",
      seoTitle: "",
      seoDescription: "",
      status: "draft",
    });

  useEffect(() => {
    loadPage();
  }, []);

  async function loadPage() {
    try {
      const res = await fetch(
        `/api/admin/content/${params.id}`,
        {
          cache: "no-store",
        }
      );

      const data =
        await res.json();

      if (data.page) {
        setForm({
          title:
            data.page.title || "",
          slug:
            data.page.slug || "",
          content:
            data.page.content ||
            "",
          seoTitle:
            data.page.seoTitle ||
            "",
          seoDescription:
            data.page
              .seoDescription ||
            "",
          status:
            data.page.status ||
            "draft",
        });
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  async function savePage() {
    try {
      setSaving(true);

      await fetch(
        `/api/admin/content/${params.id}`,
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

      alert(
        "Page saved successfully"
      );
    } catch (error) {
      console.error(error);
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <div className="rounded-3xl border bg-white p-10 text-center">
        Loading...
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-black">
          Content Editor
        </h1>

        <p className="mt-2 text-slate-500">
          Page Builder & SEO
        </p>
      </div>

      <div className="rounded-3xl border bg-white p-6">
        <h2 className="mb-4 text-xl font-bold">
          Basic Information
        </h2>

        <div className="space-y-4">
          <input
            value={form.title}
            onChange={(e) =>
              setForm({
                ...form,
                title:
                  e.target.value,
              })
            }
            placeholder="Page Title"
            className="w-full rounded-2xl border p-3"
          />

          <input
            value={form.slug}
            onChange={(e) =>
              setForm({
                ...form,
                slug:
                  e.target.value,
              })
            }
            placeholder="Slug"
            className="w-full rounded-2xl border p-3"
          />

          <select
            value={form.status}
            onChange={(e) =>
              setForm({
                ...form,
                status:
                  e.target.value,
              })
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
        </div>
      </div>

      <div className="rounded-3xl border bg-white p-6">
        <h2 className="mb-4 text-xl font-bold">
          Content
        </h2>

        <textarea
          value={form.content}
          onChange={(e) =>
            setForm({
              ...form,
              content:
                e.target.value,
            })
          }
          rows={16}
          className="w-full rounded-2xl border p-4"
          placeholder="Write content here..."
        />
      </div>

      <div className="rounded-3xl border bg-white p-6">
        <h2 className="mb-4 text-xl font-bold">
          SEO
        </h2>

        <div className="space-y-4">
          <input
            value={form.seoTitle}
            onChange={(e) =>
              setForm({
                ...form,
                seoTitle:
                  e.target.value,
              })
            }
            placeholder="SEO Title"
            className="w-full rounded-2xl border p-3"
          />

          <textarea
            value={
              form.seoDescription
            }
            onChange={(e) =>
              setForm({
                ...form,
                seoDescription:
                  e.target.value,
              })
            }
            rows={4}
            placeholder="SEO Description"
            className="w-full rounded-2xl border p-3"
          />
        </div>
      </div>

      <button
        onClick={savePage}
        disabled={saving}
        className="rounded-2xl bg-purple-600 px-8 py-4 font-bold text-white"
      >
        {saving
          ? "Saving..."
          : "Save Page"}
      </button>
    </div>
  );
}