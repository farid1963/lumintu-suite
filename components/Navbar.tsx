"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function Navbar() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const login = localStorage.getItem("isLoggedIn");
    setIsLoggedIn(!!login);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("userEmail");

    window.location.href = "/";
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur border-b">
      <div className="container h-16 flex items-center justify-between">
        <Link href="/" className="font-extrabold text-xl">
          Lumintu
        </Link>

        <div className="hidden md:flex gap-8">
          <a href="#fitur">Fitur</a>
          <a href="#cara-kerja">Cara Kerja</a>
          <a href="#harga">Harga</a>
        </div>

        {!isLoggedIn ? (
          <Link
            href="/login"
            className="bg-black text-white px-4 py-2 rounded-xl"
          >
            Login
          </Link>
        ) : (
          <div className="flex gap-3">
            <Link
              href="/member"
              className="bg-purple-600 text-white px-4 py-2 rounded-xl"
            >
              Dashboard
            </Link>

            <button
              onClick={handleLogout}
              className="bg-red-500 text-white px-4 py-2 rounded-xl"
            >
              Logout
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}