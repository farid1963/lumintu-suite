"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";

export default function UploadAssetPage() {
  const router = useRouter();

  const inputRef =
    useRef<HTMLInputElement>(null);

  const [uploading, setUploading] =
    useState(false);

  const [progress, setProgress] =
    useState(0);

  const [message, setMessage] =
    useState("");

  async function uploadFile(
    file: File
  ) {
    try {
      setUploading(true);
      setProgress(20);

      const formData =
        new FormData();

      formData.append(
        "file",
        file
      );

      const response =
        await fetch(
          "/api/admin/assets/upload",
          {
            method: "POST",
            body: formData,
          }
        );

      setProgress(80);

      const result =
        await response.json();

      if (!result.success) {
        throw new Error(
          result.message
        );
      }

      setProgress(100);

      setMessage(
        "Upload berhasil"
      );

      setTimeout(() => {
        router.push(
          "/admin/assets"
        );
      }, 1000);
    } catch {
      setMessage(
        "Upload gagal"
      );
    } finally {
      setUploading(false);
    }
  }

  async function handleChange(
    e: React.ChangeEvent<HTMLInputElement>
  ) {
    const file =
      e.target.files?.[0];

    if (!file) return;

    await uploadFile(file);
  }

  async function handleDrop(
    e: React.DragEvent<HTMLDivElement>
  ) {
    e.preventDefault();

    const file =
      e.dataTransfer.files?.[0];

    if (!file) return;

    await uploadFile(file);
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-black">
          Upload Asset
        </h1>

        <p className="mt-2 text-slate-500">
          Upload gambar, PDF,
          ZIP, RAR, video dan
          file digital lainnya.
        </p>
      </div>

      <div
        onDragOver={(e) =>
          e.preventDefault()
        }
        onDrop={handleDrop}
        onClick={() =>
          inputRef.current?.click()
        }
        className="cursor-pointer rounded-3xl border-2 border-dashed border-slate-300 bg-white p-16 text-center hover:border-violet-500"
      >
        <div className="text-6xl">
          📁
        </div>

        <h2 className="mt-4 text-xl font-bold">
          Drag & Drop File
        </h2>

        <p className="mt-2 text-slate-500">
          atau klik untuk memilih
          file
        </p>

        <p className="mt-4 text-xs text-slate-400">
          JPG • PNG • WEBP • PDF
          • ZIP • RAR • 7Z • MP4
        </p>

        <input
          ref={inputRef}
          type="file"
          className="hidden"
          onChange={
            handleChange
          }
        />
      </div>

      {uploading && (
        <div className="rounded-2xl bg-white border p-6">
          <div className="mb-2 flex justify-between">
            <span>
              Uploading...
            </span>

            <span>
              {progress}%
            </span>
          </div>

          <div className="h-3 overflow-hidden rounded-full bg-slate-200">
            <div
              className="h-full bg-violet-600 transition-all"
              style={{
                width: `${progress}%`,
              }}
            />
          </div>
        </div>
      )}

      {message && (
        <div className="rounded-2xl border bg-white p-4">
          {message}
        </div>
      )}

      <div className="grid gap-4 md:grid-cols-4">
        <div className="rounded-2xl border bg-white p-5">
          🖼️ Images
        </div>

        <div className="rounded-2xl border bg-white p-5">
          📄 Documents
        </div>

        <div className="rounded-2xl border bg-white p-5">
          📦 Archives
        </div>

        <div className="rounded-2xl border bg-white p-5">
          🎥 Videos
        </div>
      </div>
    </div>
  );
}