"use client";

import { useState } from "react";

export default function ForgotPasswordPage() {
  const [email, setEmail] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const [message, setMessage] =
    useState("");

  async function submit() {
    try {
      setLoading(true);
      setMessage("");

      const res = await fetch(
        "/api/auth/forgot-password",
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify({
            email,
          }),
        }
      );

      const result =
        await res.json();

      if (!res.ok) {
        throw new Error(
          result.message
        );
      }

      setMessage(
        result.message
      );
    } catch (error: any) {
      setMessage(
        error.message ||
          "Request failed"
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-md py-20">
      <div className="rounded-3xl border bg-white p-8">
        <h1 className="mb-6 text-3xl font-black">
          Forgot Password
        </h1>

        <p className="mb-6 text-slate-500">
          Enter your email address.
        </p>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) =>
            setEmail(
              e.target.value
            )
          }
          className="mb-4 w-full rounded-xl border p-3"
        />

        <button
          onClick={submit}
          disabled={
            loading || !email
          }
          className="w-full rounded-xl bg-purple-600 py-3 font-bold text-white"
        >
          {loading
            ? "Processing..."
            : "Reset Password"}
        </button>

        {message && (
          <div className="mt-4 rounded-xl border p-3 text-sm">
            {message}
          </div>
        )}
      </div>
    </div>
  );
}