import Link from "next/link";

type Product = {
  id: string;
  name: string;
  price: number;
};

export default function ProductCard({
  product,
}: {
  product: Product;
}) {
  return (
    <div className="group overflow-hidden rounded-3xl border border-gray-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="aspect-video bg-gradient-to-br from-purple-100 via-purple-200 to-indigo-200" />

      <div className="p-5">
        <div className="mb-3 inline-flex rounded-full bg-purple-100 px-3 py-1 text-xs font-semibold text-purple-700">
          Best Seller
        </div>

        <h3 className="line-clamp-2 text-lg font-bold text-gray-900">
          {product.name}
        </h3>

        <p className="mt-2 text-sm text-gray-500">
          Automation untuk mempercepat workflow dan meningkatkan produktivitas.
        </p>

        <div className="mt-5 text-2xl font-bold text-purple-600">
          Rp {product.price.toLocaleString("id-ID")}
        </div>

        <Link
          href={`/product/${product.id}`}
          className="mt-5 flex h-12 w-full items-center justify-center rounded-xl bg-purple-600 font-semibold text-white transition hover:bg-purple-700"
        >
          Lihat Detail
        </Link>
      </div>
    </div>
  );
}