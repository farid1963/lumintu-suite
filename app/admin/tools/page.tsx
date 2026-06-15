"use client";

export default function ToolsPage() {
  const tools = [
    {
      title: "Database Backup",
      description:
        "Create and download database backup",
      status: "Ready",
    },

    {
      title: "Export Products",
      description:
        "Export all products to CSV or Excel",
      status: "Ready",
    },

    {
      title: "Export Orders",
      description:
        "Export order history and transactions",
      status: "Ready",
    },

    {
      title: "Activity Logs",
      description:
        "View administrator activity logs",
      status: "Coming Soon",
    },

    {
      title: "System Health",
      description:
        "Check application and database status",
      status: "Coming Soon",
    },

    {
      title: "Maintenance Mode",
      description:
        "Enable maintenance mode for visitors",
      status: "Ready",
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-black">
          Tools Center
        </h1>

        <p className="mt-2 text-slate-500">
          System tools, backups and maintenance
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {tools.map((tool) => (
          <div
            key={tool.title}
            className="rounded-3xl border bg-white p-6"
          >
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-xl font-bold">
                  {tool.title}
                </h2>

                <p className="mt-2 text-sm text-slate-500">
                  {tool.description}
                </p>
              </div>

              <span
                className={`rounded-full px-3 py-1 text-xs font-bold ${
                  tool.status === "Ready"
                    ? "bg-green-100 text-green-700"
                    : "bg-yellow-100 text-yellow-700"
                }`}
              >
                {tool.status}
              </span>
            </div>

            <button className="mt-6 rounded-2xl bg-purple-600 px-5 py-3 font-bold text-white">
              Open Tool
            </button>
          </div>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <div className="rounded-3xl border bg-white p-6">
          <div className="text-sm text-slate-500">
            Database
          </div>

          <div className="mt-2 text-2xl font-black text-green-600">
            Online
          </div>
        </div>

        <div className="rounded-3xl border bg-white p-6">
          <div className="text-sm text-slate-500">
            Storage
          </div>

          <div className="mt-2 text-2xl font-black text-green-600">
            Healthy
          </div>
        </div>

        <div className="rounded-3xl border bg-white p-6">
          <div className="text-sm text-slate-500">
            Payment Gateway
          </div>

          <div className="mt-2 text-2xl font-black text-yellow-600">
            Setup
          </div>
        </div>

        <div className="rounded-3xl border bg-white p-6">
          <div className="text-sm text-slate-500">
            SMTP
          </div>

          <div className="mt-2 text-2xl font-black text-yellow-600">
            Setup
          </div>
        </div>
      </div>

      <div className="rounded-3xl border border-purple-200 bg-purple-50 p-6">
        <h3 className="font-bold">
          LUMINTU Platform Roadmap
        </h3>

        <ul className="mt-4 space-y-2 text-sm">
          <li>
            ✅ Admin Dashboard
          </li>

          <li>
            ✅ Products Management
          </li>

          <li>
            ✅ Orders Management
          </li>

          <li>
            ✅ Users Management
          </li>

          <li>
            ✅ Website Builder
          </li>

          <li>
            ✅ Modules Manager
          </li>

          <li>
            ✅ Reports Center
          </li>

          <li>
            ⏳ Dynamic Module System
          </li>

          <li>
            ⏳ Affiliate Dashboard
          </li>

          <li>
            ⏳ Membership System
          </li>

          <li>
            ⏳ Blog Engine
          </li>

          <li>
            ⏳ SaaS Platform
          </li>
        </ul>
      </div>
    </div>
  );
}