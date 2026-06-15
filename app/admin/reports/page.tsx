"use client";

export default function ReportsPage() {
  const stats = [
    {
      title: "Revenue",
      value: "Rp 0",
      color: "text-green-600",
    },

    {
      title: "Orders",
      value: "0",
      color: "text-blue-600",
    },

    {
      title: "Products",
      value: "0",
      color: "text-purple-600",
    },

    {
      title: "Members",
      value: "0",
      color: "text-orange-600",
    },

    {
      title: "Affiliate Earnings",
      value: "Rp 0",
      color: "text-pink-600",
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-black">
          Reports
        </h1>

        <p className="mt-2 text-slate-500">
          Revenue, sales and business analytics
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-5">
        {stats.map((item) => (
          <div
            key={item.title}
            className="rounded-3xl border bg-white p-6"
          >
            <div className="text-sm text-slate-500">
              {item.title}
            </div>

            <div
              className={`mt-3 text-3xl font-black ${item.color}`}
            >
              {item.value}
            </div>
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-3xl border bg-white p-6">
          <h2 className="mb-4 text-xl font-bold">
            Monthly Revenue
          </h2>

          <div className="flex h-72 items-center justify-center rounded-2xl border border-dashed">
            Revenue Chart Coming Soon
          </div>
        </div>

        <div className="rounded-3xl border bg-white p-6">
          <h2 className="mb-4 text-xl font-bold">
            Sales Performance
          </h2>

          <div className="flex h-72 items-center justify-center rounded-2xl border border-dashed">
            Sales Analytics Coming Soon
          </div>
        </div>
      </div>

      <div className="rounded-3xl border bg-white p-6">
        <h2 className="mb-4 text-xl font-bold">
          Monthly Statistics
        </h2>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b bg-slate-50">
                <th className="p-4 text-left">
                  Month
                </th>

                <th className="p-4 text-left">
                  Revenue
                </th>

                <th className="p-4 text-left">
                  Orders
                </th>

                <th className="p-4 text-left">
                  Products Sold
                </th>

                <th className="p-4 text-left">
                  New Members
                </th>
              </tr>
            </thead>

            <tbody>
              {Array.from({
                length: 6,
              }).map((_, index) => (
                <tr
                  key={index}
                  className="border-b"
                >
                  <td className="p-4">
                    Month {index + 1}
                  </td>

                  <td className="p-4">
                    Rp 0
                  </td>

                  <td className="p-4">
                    0
                  </td>

                  <td className="p-4">
                    0
                  </td>

                  <td className="p-4">
                    0
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="rounded-3xl border border-green-200 bg-green-50 p-6">
        <h3 className="font-bold">
          Reports Roadmap
        </h3>

        <ul className="mt-4 space-y-2 text-sm">
          <li>
            ✅ Revenue Summary
          </li>

          <li>
            ✅ Orders Summary
          </li>

          <li>
            ✅ Product Statistics
          </li>

          <li>
            ⏳ Revenue Charts
          </li>

          <li>
            ⏳ Affiliate Reports
          </li>

          <li>
            ⏳ Customer Analytics
          </li>

          <li>
            ⏳ Export PDF
          </li>

          <li>
            ⏳ Export Excel
          </li>
        </ul>
      </div>
    </div>
  );
}