import Link from "next/link";
import { notFound } from "next/navigation";
import { revalidatePath } from "next/cache";
import { getOrder, updateOrderStatus } from "@/lib/order-service";

async function changeStatus(
  formData: FormData
) {
  "use server";

  const orderId = Number(
    formData.get("orderId")
  );

  const status = String(
    formData.get("status")
  );

  updateOrderStatus(
    orderId,
    status
  );

  revalidatePath(
    `/admin/orders/${orderId}`
  );

  revalidatePath(
    "/admin/orders"
  );
}

function getStatusColor(
  status: string
) {
  switch (
    status?.toLowerCase()
  ) {
    case "paid":
      return "bg-blue-100 text-blue-700";

    case "completed":
      return "bg-green-100 text-green-700";

    case "cancelled":
      return "bg-red-100 text-red-700";

    default:
      return "bg-yellow-100 text-yellow-700";
  }
}

export default async function OrderDetailPage({
  params,
}: {
  params: Promise<{
    id: string;
  }>;
}) {
  const { id } =
    await params;

  const order =
    getOrder(
      Number(id)
    ) as any;

  if (!order) {
    notFound();
  }

  return (
    <div>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-black">
            Order #{order.id}
          </h1>

          <p className="mt-2 text-slate-500">
            Detail pesanan pelanggan
          </p>
        </div>

        <Link
          href="/admin/orders"
          className="rounded-xl border px-4 py-2 font-semibold"
        >
          Kembali
        </Link>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <div className="rounded-3xl border bg-white p-8">
            <h2 className="mb-6 text-2xl font-black">
              Order Items
            </h2>

            <div className="space-y-4">
              {order.items?.map(
                (
                  item: any
                ) => (
                  <div
                    key={
                      item.id
                    }
                    className="flex items-center justify-between rounded-2xl border p-4"
                  >
                    <div>
                      <h3 className="font-bold">
                        {
                          item.productTitle
                        }
                      </h3>

                      <p className="text-sm text-slate-500">
                        Product ID:{" "}
                        {
                          item.productId
                        }
                      </p>
                    </div>

                    <div className="font-bold text-purple-600">
                      Rp{" "}
                      {Number(
                        item.price ||
                          0
                      ).toLocaleString(
                        "id-ID"
                      )}
                    </div>
                  </div>
                )
              )}
            </div>
          </div>
        </div>

        <div>
          <div className="rounded-3xl border bg-white p-8">
            <h2 className="mb-6 text-2xl font-black">
              Customer
            </h2>

            <div className="space-y-4">
              <div>
                <div className="text-sm text-slate-500">
                  Nama
                </div>

                <div className="font-semibold">
                  {
                    order.customerName
                  }
                </div>
              </div>

              <div>
                <div className="text-sm text-slate-500">
                  Email
                </div>

                <div className="font-semibold">
                  {
                    order.customerEmail
                  }
                </div>
              </div>

              <div>
                <div className="text-sm text-slate-500">
                  Tanggal
                </div>

                <div className="font-semibold">
                  {
                    order.createdAt
                  }
                </div>
              </div>

              <div className="border-t pt-4">
                <div className="text-sm text-slate-500">
                  Total
                </div>

                <div className="text-3xl font-black text-purple-600">
                  Rp{" "}
                  {Number(
                    order.total ||
                      0
                  ).toLocaleString(
                    "id-ID"
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 rounded-3xl border bg-white p-8">
            <h2 className="mb-4 text-xl font-black">
              Order Status
            </h2>

            <div
              className={`mb-6 rounded-xl p-3 text-center font-semibold ${getStatusColor(
                order.status
              )}`}
            >
              {order.status}
            </div>

            <form
              action={
                changeStatus
              }
              className="space-y-3"
            >
              <input
                type="hidden"
                name="orderId"
                value={
                  order.id
                }
              />

              <button
                type="submit"
                name="status"
                value="pending"
                className="w-full rounded-xl border p-3 font-semibold"
              >
                Pending
              </button>

              <button
                type="submit"
                name="status"
                value="paid"
                className="w-full rounded-xl bg-blue-600 p-3 font-semibold text-white"
              >
                Paid
              </button>

              <button
                type="submit"
                name="status"
                value="completed"
                className="w-full rounded-xl bg-green-600 p-3 font-semibold text-white"
              >
                Completed
              </button>

              <button
                type="submit"
                name="status"
                value="cancelled"
                className="w-full rounded-xl bg-red-600 p-3 font-semibold text-white"
              >
                Cancelled
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}