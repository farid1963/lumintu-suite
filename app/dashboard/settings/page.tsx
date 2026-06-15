"use client";

import {
  useEffect,
  useState,
} from "react";

export default function SettingsPage() {
  const [loading, setLoading] =
    useState(true);

  const [saving, setSaving] =
    useState(false);

  const [settings, setSettings] =
    useState<any>({});

  async function loadData() {
    const response =
      await fetch(
        "/api/settings"
      );

    const result =
      await response.json();

    const obj: any = {};

    result.settings.forEach(
      (item: any) => {
        obj[item.settingKey] =
          item.settingValue;
      }
    );

    setSettings(obj);
    setLoading(false);
  }

  async function save() {
    setSaving(true);

    await fetch(
      "/api/settings",
      {
        method: "POST",
        headers: {
          "Content-Type":
            "application/json",
        },
        body: JSON.stringify(
          settings
        ),
      }
    );

    setSaving(false);

    alert("Saved");
  }

  useEffect(() => {
    loadData();
  }, []);

  if (loading)
    return (
      <div className="p-6">
        Loading...
      </div>
    );

  return (
    <div className="p-6 max-w-5xl">
      <h1 className="text-3xl font-bold mb-8">
        Settings
      </h1>

      <div className="bg-white border rounded-xl p-6 space-y-4">
        <input
          className="w-full border rounded-lg p-3"
          placeholder="Site Name"
          value={
            settings.site_name ||
            ""
          }
          onChange={(e) =>
            setSettings({
              ...settings,
              site_name:
                e.target.value,
            })
          }
        />

        <input
          className="w-full border rounded-lg p-3"
          placeholder="Support Email"
          value={
            settings.support_email ||
            ""
          }
          onChange={(e) =>
            setSettings({
              ...settings,
              support_email:
                e.target.value,
            })
          }
        />

        <input
          className="w-full border rounded-lg p-3"
          placeholder="Midtrans Server Key"
          value={
            settings.midtrans_server_key ||
            ""
          }
          onChange={(e) =>
            setSettings({
              ...settings,
              midtrans_server_key:
                e.target.value,
            })
          }
        />

        <button
          onClick={save}
          className="bg-black text-white px-5 py-3 rounded-lg"
        >
          {saving
            ? "Saving..."
            : "Save Settings"}
        </button>
      </div>
    </div>
  );
}