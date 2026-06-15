"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function Header() {
  const [userRole, setUserRole] =
    useState<string | null>(null);

  const checkAuth = () => {
    if (typeof window === "undefined")
      return;

    const role =
      localStorage.getItem(
        "userRole"
      );

    const loggedIn =
      localStorage.getItem(
        "isLoggedIn"
      );

    if (
      loggedIn === "true"
    ) {
      setUserRole(
        role || "member"
      );
    } else {
      setUserRole(null);
    }
  };

  useEffect(() => {
    checkAuth();

    window.addEventListener(
      "focus",
      checkAuth
    );

    return () => {
      window.removeEventListener(
        "focus",
        checkAuth
      );
    };
  }, []);

  const logout = () => {
    localStorage.removeItem(
      "isLoggedIn"
    );

    localStorage.removeItem(
      "userRole"
    );

    localStorage.removeItem(
      "userEmail"
    );

    document.cookie =
      "isAdmin=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/";

    setUserRole(null);

    window.location.href =
      "/";
  };

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
        <Link
          href="/"
          className="text-2xl font-black text-purple-600"
        >
          LUMINTU Suite
        </Link>

        <nav className="hidden lg:flex items-center gap-8">
          <Link href="/products">
            Produk
          </Link>

          <Link href="/kategori">
            Kategori
          </Link>

          <Link href="/tentang">
            Tentang
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          {!userRole ? (
            <>
              <Link
                href="/register"
                className="rounded-2xl border px-5 py-3 font-semibold"
              >
                Register
              </Link>

              <Link
                href="/login"
                className="rounded-2xl bg-purple-600 px-5 py-3 font-semibold text-white"
              >
                Login
              </Link>
            </>
          ) : (
            <>
              {userRole ===
              "admin" ? (
                <Link
                  href="/admin"
                  className="rounded-2xl bg-purple-600 px-5 py-3 font-semibold text-white"
                >
                  Admin Dashboard
                </Link>
              ) : (
                <Link
                  href="/member"
                  className="rounded-2xl bg-purple-600 px-5 py-3 font-semibold text-white"
                >
                  Dashboard
                </Link>
              )}

              <button
                onClick={logout}
                className="rounded-2xl bg-red-500 px-5 py-3 font-semibold text-white"
              >
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}