"use client";

import { useRouter } from "next/navigation";

export default function AdminDashboardPage() {
  const router = useRouter();

  const logout = () => {
    document.cookie =
      "isAdmin=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";

    router.push("/admin/login");
  };

  return (
    <div className="space-y-8 py-8">

      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">

        <div>
          <h1 className="text-4xl font-black">
            Admin Dashboard
          </h1>

          <p className="mt-2 text-slate-500">
            Automation Marketplace Control Panel
          </p>
        </div>

        <button
          onClick={logout}
          className="rounded-2xl bg-red-500 px-6 py-3 font-bold text-white"
        >
          Logout
        </button>

      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">

        <div className="rounded-3xl border bg-white p-6">
          <div className="text-sm text-slate-500">
            Total Products
          </div>

          <div className="mt-3 text-4xl font-black">
            24
          </div>
        </div>

        <div className="rounded-3xl border bg-white p-6">
          <div className="text-sm text-slate-500">
            Members
          </div>

          <div className="mt-3 text-4xl font-black">
            10
          </div>
        </div>

        <div className="rounded-3xl border bg-white p-6">
          <div className="text-sm text-slate-500">
            Orders
          </div>

          <div className="mt-3 text-4xl font-black">
            5
          </div>
        </div>

        <div className="rounded-3xl border bg-white p-6">
          <div className="text-sm text-slate-500">
            Revenue
          </div>

          <div className="mt-3 text-4xl font-black">
            $250
          </div>
        </div>

      </div>

      <div className="rounded-3xl border bg-white p-6">
        <h2 className="text-2xl font-bold">
          Quick Actions
        </h2>

        <div className="mt-6 flex flex-wrap gap-4">

          <a
            href="/admin/products"
            className="rounded-2xl bg-purple-600 px-6 py-3 font-semibold text-white"
          >
            Manage Products
          </a>

          <a
            href="/admin/products/new"
            className="rounded-2xl border px-6 py-3 font-semibold"
          >
            Add Product
          </a>

        </div>
      </div>

    </div>
  );
}