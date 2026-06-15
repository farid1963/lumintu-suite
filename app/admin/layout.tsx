import Link from "next/link";
import db from "@/lib/db";

function getModules() {
  try {
    return db
      .prepare(`
        SELECT *
        FROM modules
        WHERE enabled = 1
        ORDER BY name ASC
      `)
      .all() as {
      name: string;
      slug: string;
    }[];
  } catch {
    return [];
  }
}

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const modules = getModules();

  const hasBlog = modules.some(
    (m) => m.slug === "blog"
  );

  const hasEcommerce = modules.some(
    (m) => m.slug === "ecommerce"
  );

  const hasAffiliate = modules.some(
    (m) => m.slug === "affiliate"
  );

  const hasMembership = modules.some(
    (m) => m.slug === "membership"
  );

  const hasCourses = modules.some(
    (m) => m.slug === "courses"
  );

  const hasMarketplace = modules.some(
    (m) => m.slug === "marketplace"
  );

  const hasSaas = modules.some(
    (m) => m.slug === "saas"
  );

  const hasAi = modules.some(
    (m) => m.slug === "ai"
  );

  return (
    <div className="min-h-screen bg-slate-100">
      <div className="flex">
        <aside className="w-72 min-h-screen border-r bg-white p-6">
          <div className="mb-8">
            <h1 className="text-2xl font-black">
              LUMINTU Suite
            </h1>

            <p className="text-sm text-slate-500">
              Marketplace • CMS • SaaS
            </p>
          </div>

          <nav className="space-y-6">
            <Link
              href="/admin"
              className="block rounded-xl px-3 py-2 hover:bg-slate-100"
            >
              Dashboard
            </Link>

            {hasEcommerce && (
              <div>
                <div className="mb-2 px-3 text-xs font-bold uppercase text-slate-400">
                  Catalog
                </div>

                <div className="space-y-1">
                  <Link
                    href="/admin/products"
                    className="block rounded-xl px-3 py-2 hover:bg-slate-100"
                  >
                    Products
                  </Link>

                  <Link
                    href="/admin/categories"
                    className="block rounded-xl px-3 py-2 hover:bg-slate-100"
                  >
                    Categories
                  </Link>

                  <Link
                    href="/admin/assets"
                    className="block rounded-xl px-3 py-2 hover:bg-slate-100"
                  >
                    Assets
                  </Link>
                </div>
              </div>
            )}

            {hasEcommerce && (
              <div>
                <div className="mb-2 px-3 text-xs font-bold uppercase text-slate-400">
                  Sales
                </div>

                <div className="space-y-1">
                  <Link
                    href="/admin/orders"
                    className="block rounded-xl px-3 py-2 hover:bg-slate-100"
                  >
                    Orders
                  </Link>

                  <Link
                    href="/admin/downloads"
                    className="block rounded-xl px-3 py-2 hover:bg-slate-100"
                  >
                    Downloads
                  </Link>
                </div>
              </div>
            )}

            {hasMembership && (
              <div>
                <div className="mb-2 px-3 text-xs font-bold uppercase text-slate-400">
                  Membership
                </div>

                <div className="space-y-1">
                  <Link
                    href="/admin/members"
                    className="block rounded-xl px-3 py-2 hover:bg-slate-100"
                  >
                    Members
                  </Link>

                  <Link
                    href="/admin/users"
                    className="block rounded-xl px-3 py-2 hover:bg-slate-100"
                  >
                    Users
                  </Link>
                </div>
              </div>
            )}

            <div>
              <div className="mb-2 px-3 text-xs font-bold uppercase text-slate-400">
                Website
              </div>

              <div className="space-y-1">
                <Link
                  href="/admin/website"
                  className="block rounded-xl px-3 py-2 hover:bg-slate-100"
                >
                  Website Builder
                </Link>

                <Link
                  href="/admin/banners"
                  className="block rounded-xl px-3 py-2 hover:bg-slate-100"
                >
                  Banners
                </Link>
              </div>
            </div>

            {hasAffiliate && (
              <div>
                <div className="mb-2 px-3 text-xs font-bold uppercase text-slate-400">
                  Affiliate
                </div>

                <div className="space-y-1">
                  <Link
                    href="/admin/affiliates"
                    className="block rounded-xl px-3 py-2 hover:bg-slate-100"
                  >
                    Affiliates
                  </Link>

                  <Link
                    href="/admin/affiliate-sales"
                    className="block rounded-xl px-3 py-2 hover:bg-slate-100"
                  >
                    Commissions
                  </Link>
                </div>
              </div>
            )}

            {hasBlog && (
              <div>
                <div className="mb-2 px-3 text-xs font-bold uppercase text-slate-400">
                  Content
                </div>

                <div className="space-y-1">
                  <Link
                    href="/admin/content"
                    className="block rounded-xl px-3 py-2 hover:bg-slate-100"
                  >
                    Pages
                  </Link>
                </div>
              </div>
            )}

            {hasCourses && (
              <Link
                href="/admin/courses"
                className="block rounded-xl px-3 py-2 hover:bg-slate-100"
              >
                Courses
              </Link>
            )}

            {hasMarketplace && (
              <Link
                href="/admin/vendors"
                className="block rounded-xl px-3 py-2 hover:bg-slate-100"
              >
                Vendors
              </Link>
            )}

            {hasSaas && (
              <Link
                href="/admin/saas"
                className="block rounded-xl px-3 py-2 hover:bg-slate-100"
              >
                SaaS
              </Link>
            )}

            {hasAi && (
              <Link
                href="/admin/ai"
                className="block rounded-xl px-3 py-2 hover:bg-slate-100"
              >
                AI Tools
              </Link>
            )}

            <div>
              <div className="mb-2 px-3 text-xs font-bold uppercase text-slate-400">
                System
              </div>

              <div className="space-y-1">
                <Link
                  href="/admin/reports"
                  className="block rounded-xl px-3 py-2 hover:bg-slate-100"
                >
                  Reports
                </Link>

                <Link
                  href="/admin/tools"
                  className="block rounded-xl px-3 py-2 hover:bg-slate-100"
                >
                  Tools
                </Link>

                <Link
                  href="/admin/modules"
                  className="block rounded-xl px-3 py-2 hover:bg-slate-100"
                >
                  Modules
                </Link>

                <Link
                  href="/admin/settings"
                  className="block rounded-xl px-3 py-2 hover:bg-slate-100"
                >
                  Settings
                </Link>
              </div>
            </div>
          </nav>
        </aside>

        <main className="flex-1 p-8">
          {children}
        </main>
      </div>
    </div>
  );
}