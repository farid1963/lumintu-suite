"use client";

import { useEffect, useState } from "react";

interface WebsiteSection {
  id: number;
  sectionKey: string;
  sectionValue: string;
}

export default function WebsitePage() {
  const [sections, setSections] =
    useState<WebsiteSection[]>([]);

  const [loading, setLoading] =
    useState(true);

  const [saving, setSaving] =
    useState(false);

  const [heroTitle, setHeroTitle] =
    useState("");

  const [heroSubtitle, setHeroSubtitle] =
    useState("");

  const [heroButton, setHeroButton] =
    useState("");

  const [footerText, setFooterText] =
    useState("");

  const [seoTitle, setSeoTitle] =
    useState("");

  const [seoDescription, setSeoDescription] =
    useState("");

  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    try {
      const res = await fetch(
        "/api/admin/website",
        {
          cache: "no-store",
        }
      );

      const data =
        await res.json();

      const rows =
        data.sections || [];

      setSections(rows);

      const hero =
        rows.find(
          (x: WebsiteSection) =>
            x.sectionKey ===
            "hero"
        );

      const footer =
        rows.find(
          (x: WebsiteSection) =>
            x.sectionKey ===
            "footer"
        );

      const seo =
        rows.find(
          (x: WebsiteSection) =>
            x.sectionKey ===
            "seo"
        );

      try {
        const heroData =
          hero?.sectionValue
            ? JSON.parse(
                hero.sectionValue
              )
            : {};

        setHeroTitle(
          heroData.title || ""
        );

        setHeroSubtitle(
          heroData.subtitle ||
            ""
        );

        setHeroButton(
          heroData.button || ""
        );
      } catch {}

      try {
        const footerData =
          footer?.sectionValue
            ? JSON.parse(
                footer.sectionValue
              )
            : {};

        setFooterText(
          footerData.text || ""
        );
      } catch {}

      try {
        const seoData =
          seo?.sectionValue
            ? JSON.parse(
                seo.sectionValue
              )
            : {};

        setSeoTitle(
          seoData.title || ""
        );

        setSeoDescription(
          seoData.description ||
            ""
        );
      } catch {}
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  async function saveAll() {
    try {
      setSaving(true);

      await fetch(
        "/api/admin/website",
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify({
            hero: {
              title: heroTitle,
              subtitle:
                heroSubtitle,
              button:
                heroButton,
            },

            footer: {
              text: footerText,
            },

            seo: {
              title: seoTitle,
              description:
                seoDescription,
            },
          }),
        }
      );

      alert(
        "Website settings saved"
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
          Website Builder V2
        </h1>

        <p className="mt-2 text-slate-500">
          Visual Website Manager
        </p>
      </div>

      <div className="grid gap-8">
        <div className="rounded-3xl border bg-white p-6">
          <h2 className="mb-6 text-xl font-bold">
            Hero Section
          </h2>

          <div className="space-y-4">
            <input
              value={heroTitle}
              onChange={(e) =>
                setHeroTitle(
                  e.target.value
                )
              }
              placeholder="Hero Title"
              className="w-full rounded-2xl border p-3"
            />

            <textarea
              value={
                heroSubtitle
              }
              onChange={(e) =>
                setHeroSubtitle(
                  e.target.value
                )
              }
              rows={3}
              placeholder="Hero Subtitle"
              className="w-full rounded-2xl border p-3"
            />

            <input
              value={heroButton}
              onChange={(e) =>
                setHeroButton(
                  e.target.value
                )
              }
              placeholder="Button Text"
              className="w-full rounded-2xl border p-3"
            />
          </div>
        </div>

        <div className="rounded-3xl border bg-white p-6">
          <h2 className="mb-6 text-xl font-bold">
            Footer
          </h2>

          <textarea
            value={footerText}
            onChange={(e) =>
              setFooterText(
                e.target.value
              )
            }
            rows={4}
            placeholder="Footer Text"
            className="w-full rounded-2xl border p-3"
          />
        </div>

        <div className="rounded-3xl border bg-white p-6">
          <h2 className="mb-6 text-xl font-bold">
            SEO
          </h2>

          <div className="space-y-4">
            <input
              value={seoTitle}
              onChange={(e) =>
                setSeoTitle(
                  e.target.value
                )
              }
              placeholder="SEO Title"
              className="w-full rounded-2xl border p-3"
            />

            <textarea
              value={
                seoDescription
              }
              onChange={(e) =>
                setSeoDescription(
                  e.target.value
                )
              }
              rows={4}
              placeholder="SEO Description"
              className="w-full rounded-2xl border p-3"
            />
          </div>
        </div>

        <div className="rounded-3xl border border-purple-200 bg-purple-50 p-6">
          <h3 className="mb-4 font-bold">
            Live Preview
          </h3>

          <div className="rounded-2xl bg-white p-6">
            <h1 className="text-4xl font-black">
              {heroTitle ||
                "Your Hero Title"}
            </h1>

            <p className="mt-3 text-slate-600">
              {heroSubtitle ||
                "Your subtitle"}
            </p>

            <button className="mt-4 rounded-xl bg-purple-600 px-5 py-3 font-bold text-white">
              {heroButton ||
                "Get Started"}
            </button>
          </div>
        </div>
      </div>

      <button
        onClick={saveAll}
        disabled={saving}
        className="rounded-2xl bg-purple-600 px-8 py-4 font-bold text-white"
      >
        {saving
          ? "Saving..."
          : "Save Website"}
      </button>
    </div>
  );
}