import Link from "next/link";
import db from "@/lib/db";

function getStats() {
  try {
    const products =
      db.prepare(
        `SELECT COUNT(*) as total FROM products`
      ).get() as {
        total: number;
      };

    const orders =
      db.prepare(
        `SELECT COUNT(*) as total FROM orders`
      ).get() as {
        total: number;
      };

    const members =
      db.prepare(
        `SELECT COUNT(*) as total FROM members`
      ).get() as {
        total: number;
      };

    const media =
      db.prepare(
        `SELECT COUNT(*) as total FROM media`
      ).get() as {
        total: number;
      };

    return {
      products:
        products?.total || 0,
      orders:
        orders?.total || 0,
      members:
        members?.total || 0,
      media:
        media?.total || 0,
    };
  } catch {
    return {
      products: 0,
      orders: 0,
      members: 0,
      media: 0,
    };
  }
}

function getRecentOrders() {
  try {
    return db
      .prepare(`
        SELECT *
        FROM orders
        ORDER BY id DESC
        LIMIT 5
      `)
      .all() as any[];
  } catch {
    return [];
  }
}

export default function AdminOverviewPage() {
  const stats = getStats();

  const recentOrders =
    getRecentOrders();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-black">
          LUMINTU Suite
        </h1>

        <p className="mt-2 text-slate-500">
          Marketplace • CMS • SaaS
          Platform
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-2xl bg-white p-6 shadow-sm border">
          <div className="text-4xl">
            🛍️
          </div>

          <div className="mt-4 text-sm text-slate-500">
            Products
          </div>

          <div className="text-3xl font-black">
            {stats.products}
          </div>
        </div>

        <div className="rounded-2xl bg-white p-6 shadow-sm border">
          <div className="text-4xl">
            📦
          </div>

          <div className="mt-4 text-sm text-slate-500">
            Orders
          </div>

          <div className="text-3xl font-black">
            {stats.orders}
          </div>
        </div>

        <div className="rounded-2xl bg-white p-6 shadow-sm border">
          <div className="text-4xl">
            👥
          </div>

          <div className="mt-4 text-sm text-slate-500">
            Members
          </div>

          <div className="text-3xl font-black">
            {stats.members}
          </div>
        </div>

        <div className="rounded-2xl bg-white p-6 shadow-sm border">
          <div className="text-4xl">
            📁
          </div>

          <div className="mt-4 text-sm text-slate-500">
            Assets
          </div>

          <div className="text-3xl font-black">
            {stats.media}
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 rounded-2xl bg-white border p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold">
              Recent Orders
            </h2>

            <Link
              href="/admin/orders"
              className="text-sm font-medium text-violet-600"
            >
              View All
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="py-3 text-left">
                    ID
                  </th>

                  <th className="py-3 text-left">
                    Customer
                  </th>

                  <th className="py-3 text-left">
                    Total
                  </th>

                  <th className="py-3 text-left">
                    Status
                  </th>
                </tr>
              </thead>

              <tbody>
                {recentOrders.length >
                0 ? (
                  recentOrders.map(
                    (order) => (
                      <tr
                        key={order.id}
                        className="border-b"
                      >
                        <td className="py-3">
                          #{order.id}
                        </td>

                        <td className="py-3">
                          {
                            order.customerName
                          }
                        </td>

                        <td className="py-3">
                          Rp{" "}
                          {Number(
                            order.total || 0
                          ).toLocaleString(
                            "id-ID"
                          )}
                        </td>

                        <td className="py-3">
                          <span className="rounded-full bg-green-100 px-3 py-1 text-xs text-green-700">
                            {
                              order.status
                            }
                          </span>
                        </td>
                      </tr>
                    )
                  )
                ) : (
                  <tr>
                    <td
                      colSpan={4}
                      className="py-6 text-center text-slate-500"
                    >
                      No orders yet
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className="rounded-2xl bg-white border p-6">
          <h2 className="mb-6 text-xl font-bold">
            Quick Actions
          </h2>

          <div className="space-y-3">
            <Link
              href="/admin/products"
              className="block rounded-xl border p-4 hover:bg-slate-50"
            >
              🛍️ Manage Products
            </Link>

            <Link
              href="/admin/assets"
              className="block rounded-xl border p-4 hover:bg-slate-50"
            >
              📁 Asset Manager
            </Link>

            <Link
              href="/admin/categories"
              className="block rounded-xl border p-4 hover:bg-slate-50"
            >
              📂 Categories
            </Link>

            <Link
              href="/admin/members"
              className="block rounded-xl border p-4 hover:bg-slate-50"
            >
              👥 Members
            </Link>

            <Link
              href="/admin/settings"
              className="block rounded-xl border p-4 hover:bg-slate-50"
            >
              ⚙️ Settings
            </Link>
          </div>
        </div>
      </div>

      <div className="rounded-2xl bg-white border p-6">
        <h2 className="mb-6 text-xl font-bold">
          System Status
        </h2>

        <div className="grid gap-4 md:grid-cols-4">
          <div className="rounded-xl border p-4">
            🟢 Database Ready
          </div>

          <div className="rounded-xl border p-4">
            🟢 Content Engine
          </div>

          <div className="rounded-xl border p-4">
            🟢 Website Builder
          </div>

          <div className="rounded-xl border p-4">
            🟡 Asset Manager
          </div>
        </div>
      </div>
    </div>
  );
}