"use client";

import { useEffect, useState } from "react";

interface ModuleItem {
  id: number;
  name: string;
  slug: string;
  enabled: number;
}

export default function ModulesPage() {
  const [modules, setModules] =
    useState<ModuleItem[]>([]);

  const [loading, setLoading] =
    useState(true);

  const [savingId, setSavingId] =
    useState<number | null>(null);

  useEffect(() => {
    loadModules();
  }, []);

  async function loadModules() {
    try {
      const res = await fetch(
        "/api/admin/modules",
        {
          cache: "no-store",
        }
      );

      const data =
        await res.json();

      setModules(
        data.modules || []
      );
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  async function toggleModule(
    moduleId: number
  ) {
    try {
      setSavingId(moduleId);

      const res = await fetch(
        "/api/admin/modules",
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify({
            id: moduleId,
          }),
        }
      );

      const data =
        await res.json();

      if (data.success) {
        loadModules();
      }
    } catch (error) {
      console.error(error);
    } finally {
      setSavingId(null);
    }
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-black">
          Modules
        </h1>

        <p className="mt-2 text-slate-500">
          Enable or disable platform
          features
        </p>
      </div>

      <div className="grid gap-6">
        {loading ? (
          <div className="rounded-3xl border bg-white p-8 text-center">
            Loading modules...
          </div>
        ) : (
          modules.map((module) => (
            <div
              key={module.id}
              className="rounded-3xl border bg-white p-6"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold">
                    {module.name}
                  </h2>

                  <p className="mt-1 text-sm text-slate-500">
                    {module.slug}
                  </p>
                </div>

                <button
                  onClick={() =>
                    toggleModule(
                      module.id
                    )
                  }
                  disabled={
                    savingId ===
                    module.id
                  }
                  className={`rounded-2xl px-5 py-3 font-bold text-white transition ${
                    module.enabled
                      ? "bg-green-600"
                      : "bg-slate-500"
                  }`}
                >
                  {savingId ===
                  module.id
                    ? "Saving..."
                    : module.enabled
                    ? "ON"
                    : "OFF"}
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      <div className="rounded-3xl border border-blue-200 bg-blue-50 p-6">
        <h3 className="font-bold">
          Active Modules
        </h3>

        <div className="mt-3 flex flex-wrap gap-2">
          {modules
            .filter(
              (m) =>
                m.enabled === 1
            )
            .map((m) => (
              <span
                key={m.id}
                className="rounded-full bg-green-100 px-3 py-1 text-sm font-medium text-green-700"
              >
                {m.name}
              </span>
            ))}
        </div>
      </div>
    </div>
  );
}