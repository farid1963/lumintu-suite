"use client";

import Link from "next/link";
import { Home, Grid3X3, Crown, User } from "lucide-react";

export default function BottomNav() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 border-t bg-white md:hidden">
      <div className="grid grid-cols-4 py-3">
        <Link
          href="/"
          className="flex flex-col items-center gap-1 text-xs"
        >
          <Home size={20} />
          Home
        </Link>

        <Link
          href="/youtube"
          className="flex flex-col items-center gap-1 text-xs"
        >
          <Grid3X3 size={20} />
          Kategori
        </Link>

        <Link
          href="/member"
          className="flex flex-col items-center gap-1 text-xs"
        >
          <Crown size={20} />
          Member
        </Link>

        <Link
          href="/account"
          className="flex flex-col items-center gap-1 text-xs"
        >
          <User size={20} />
          Akun
        </Link>
      </div>
    </div>
  );
}