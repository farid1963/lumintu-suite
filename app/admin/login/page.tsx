"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLoginPage() {
  const router = useRouter();

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState("");

  const handleLogin = async (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      if (
        email ===
          "admin@admin.com" &&
        password ===
          "admin123"
      ) {
        document.cookie =
          "isAdmin=true; path=/";

        localStorage.setItem(
          "isLoggedIn",
          "true"
        );

        localStorage.setItem(
          "userRole",
          "admin"
        );

        localStorage.setItem(
          "userEmail",
          email
        );

        router.push(
          "/admin/products"
        );

        router.refresh();

        return;
      }

      setError(
        "Email atau password salah"
      );
    } catch (error) {
      console.error(error);

      setError(
        "Terjadi kesalahan"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-[80vh] items-center justify-center px-4">
      <div className="w-full max-w-md rounded-3xl border bg-white p-8 shadow-sm">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-black">
            Admin Login
          </h1>

          <p className="mt-2 text-slate-500">
            LUMINTU Suite
          </p>
        </div>

        <form
          onSubmit={handleLogin}
          className="space-y-4"
        >
          <input
            type="email"
            placeholder="Admin Email"
            value={email}
            onChange={(e) =>
              setEmail(
                e.target.value
              )
            }
            className="w-full rounded-xl border p-3"
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) =>
              setPassword(
                e.target.value
              )
            }
            className="w-full rounded-xl border p-3"
            required
          />

          {error && (
            <div className="rounded-xl bg-red-50 p-3 text-sm text-red-600">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-purple-600 p-3 font-bold text-white"
          >
            {loading
              ? "Loading..."
              : "Login"}
          </button>
        </form>

        <div className="mt-6 rounded-xl bg-slate-50 p-4 text-sm">
          <div>
            Email:
            admin@admin.com
          </div>

          <div>
            Password:
            admin123
          </div>
        </div>
      </div>
    </div>
  );
}