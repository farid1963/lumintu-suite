import Link from "next/link";
import {
  getProductsPaginated,
} from "@/lib/product-service";

interface Props {
  searchParams: Promise<{
    page?: string;
    search?: string;
  }>;
}

export default async function ProductsPage({
  searchParams,
}: Props) {
  const params =
    await searchParams;

  const page = Number(
    params.page || "1"
  );

  const search =
    params.search || "";

  const result =
    await getProductsPaginated(
      page,
      12,
      search
    );

  const products =
    result.products;

  return (
    <div className="py-10">
      <div className="mb-10">
        <h1 className="text-4xl font-black">
          Semua Produk
        </h1>

        <p className="mt-2 text-slate-500">
          Marketplace Tools &
          Automation
        </p>
      </div>

      <div className="mb-8">
        <form
          action="/products"
          method="GET"
        >
          <input
            type="text"
            name="search"
            defaultValue={search}
            placeholder="Cari produk..."
            className="w-full rounded-xl border p-3"
          />
        </form>
      </div>

      {products.length === 0 ? (
        <div className="rounded-2xl border bg-white p-10 text-center">
          <p className="text-slate-500">
            Produk tidak ditemukan.
          </p>
        </div>
      ) : (
        <>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {products.map(
              (product: any) => (
                <div
                  key={
                    product.id
                  }
                  className="overflow-hidden rounded-2xl border bg-white"
                >
                  <div className="aspect-video overflow-hidden bg-slate-100">
                    {product.image ? (
                      <img
                        src={
                          product.image
                        }
                        alt={
                          product.title
                        }
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-slate-400">
                        No Image
                      </div>
                    )}
                  </div>

                  <div className="p-5">
                    <h2 className="line-clamp-2 text-lg font-bold">
                      {
                        product.title
                      }
                    </h2>

                    <p className="mt-2 line-clamp-3 text-sm text-slate-500">
                      {
                        product.shortDescription
                      }
                    </p>

                    <div className="mt-4 text-xl font-bold text-purple-600">
                      Rp{" "}
                      {Number(
                        product.price ||
                          0
                      ).toLocaleString(
                        "id-ID"
                      )}
                    </div>

                    <Link
                      href={`/product/${product.id}`}
                      className="mt-4 block rounded-xl bg-purple-600 py-3 text-center font-semibold text-white transition hover:bg-purple-700"
                    >
                      View Product
                    </Link>
                  </div>
                </div>
              )
            )}
          </div>

          {result.totalPages >
            1 && (
            <div className="mt-10 flex flex-wrap justify-center gap-2">
              {Array.from(
                {
                  length:
                    result.totalPages,
                },
                (_, index) => {
                  const current =
                    index + 1;

                  return (
                    <Link
                      key={
                        current
                      }
                      href={`/products?page=${current}&search=${encodeURIComponent(
                        search
                      )}`}
                      className={`rounded-xl px-4 py-2 border ${
                        current ===
                        page
                          ? "bg-purple-600 text-white border-purple-600"
                          : "bg-white"
                      }`}
                    >
                      {current}
                    </Link>
                  );
                }
              )}
            </div>
          )}
        </>
      )}
    </div>
  );
}