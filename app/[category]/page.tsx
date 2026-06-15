import Link from "next/link";
import { notFound } from "next/navigation";
import { getProducts } from "@/lib/product-service";

export default async function CategoryPage({
  params,
}: {
  params: Promise<{
    category: string;
  }>;
}) {
  const { category } =
    await params;

  const products =
    await getProducts();

  const categoryProducts =
    products.filter(
      (product: any) =>
        product.category?.toLowerCase() ===
        category.toLowerCase()
    );

  if (
    categoryProducts.length === 0
  ) {
    notFound();
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold capitalize">
          {category}
        </h1>

        <div className="mt-4 flex gap-6 text-sm text-gray-500">
          <span>
            {
              categoryProducts.length
            }{" "}
            Produk
          </span>

          <span>
            Database SQLite
          </span>
        </div>
      </div>

      <input
        type="text"
        placeholder="Cari produk..."
        className="w-full rounded-2xl border px-4 py-3"
      />

      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">
        {categoryProducts.map(
          (product: any) => (
            <Link
              key={product.id}
              href={`/product/${product.id}`}
              className="overflow-hidden rounded-3xl border bg-white transition hover:-translate-y-1 hover:shadow-xl"
            >
              {product.image ? (
                <img
                  src={
                    product.image
                  }
                  alt={
                    product.title
                  }
                  className="aspect-video w-full object-cover"
                />
              ) : (
                <div className="aspect-video bg-gradient-to-br from-purple-100 to-indigo-200" />
              )}

              <div className="p-4">
                <div className="mb-2 inline-flex rounded-full bg-purple-100 px-3 py-1 text-xs font-semibold text-purple-700">
                  {
                    product.category
                  }
                </div>

                <h3 className="font-bold">
                  {product.title}
                </h3>

                <p className="mt-2 line-clamp-2 text-sm text-gray-500">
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
              </div>
            </Link>
          )
        )}
      </div>
    </div>
  );
}