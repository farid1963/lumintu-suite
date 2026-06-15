"use client";

import {
  useState,
} from "react";

export default function EmailPage() {
  const [to, setTo] =
    useState("");

  const [
    subject,
    setSubject,
  ] = useState("");

  const [html, setHtml] =
    useState("");

  const [
    loading,
    setLoading,
  ] = useState(false);

  async function send() {
    setLoading(true);

    try {
      await fetch(
        "/api/email/send",
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify({
            to,
            subject,
            html,
          }),
        }
      );

      alert(
        "Email sent"
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="p-6 max-w-5xl">
      <h1 className="text-3xl font-bold mb-8">
        Email Center
      </h1>

      <div className="bg-white border rounded-xl p-6 space-y-4">
        <input
          className="w-full border rounded-lg p-3"
          placeholder="Recipient"
          value={to}
          onChange={(e) =>
            setTo(
              e.target.value
            )
          }
        />

        <input
          className="w-full border rounded-lg p-3"
          placeholder="Subject"
          value={subject}
          onChange={(e) =>
            setSubject(
              e.target.value
            )
          }
        />

        <textarea
          rows={10}
          className="w-full border rounded-lg p-3"
          value={html}
          onChange={(e) =>
            setHtml(
              e.target.value
            )
          }
        />

        <button
          onClick={send}
          disabled={loading}
          className="bg-black text-white px-5 py-3 rounded-lg"
        >
          {loading
            ? "Sending..."
            : "Send Email"}
        </button>
      </div>
    </div>
  );
}