import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getProduct,
  getProducts,
} from "@/lib/product-service";

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } =
    await params;

  const product =
    await getProduct(
      Number(id)
    );

  if (!product) {
    notFound();
  }

  const products =
    await getProducts();

  const relatedProducts =
    products
      .filter(
        (item: any) =>
          item.id !== product.id
      )
      .slice(0, 3);

  return (
    <div className="py-10">
      <div className="grid gap-10 lg:grid-cols-2">
        <div>
          <div className="overflow-hidden rounded-3xl border bg-white">
            {product.image ? (
              <img
                src={product.image}
                alt={product.title}
                className="h-[500px] w-full object-cover"
              />
            ) : (
              <div className="flex h-[500px] items-center justify-center bg-slate-100 text-slate-400">
                No Image
              </div>
            )}
          </div>
        </div>

        <div>
          <div className="mb-3 inline-block rounded-full bg-purple-100 px-4 py-2 text-sm font-semibold text-purple-700">
            {product.category}
          </div>

          <h1 className="text-5xl font-black">
            {product.title}
          </h1>

          {product.shortDescription && (
            <p className="mt-4 text-lg text-slate-500">
              {
                product.shortDescription
              }
            </p>
          )}

          <p className="mt-6 whitespace-pre-wrap text-lg text-slate-600">
            {product.description}
          </p>

          <div className="mt-8 text-4xl font-black text-purple-600">
            Rp{" "}
            {Number(
              product.price || 0
            ).toLocaleString(
              "id-ID"
            )}
          </div>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href={`/checkout?productId=${product.id}`}
              className="rounded-2xl bg-purple-600 px-8 py-4 font-bold text-white"
            >
              Buy Now
            </Link>

            {product.demoUrl && (
              <a
                href={
                  product.demoUrl
                }
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-2xl border px-8 py-4 font-bold"
              >
                Demo
              </a>
            )}

            <Link
              href="/member"
              className="rounded-2xl border px-8 py-4 font-bold"
            >
              Member Area
            </Link>
          </div>
        </div>
      </div>

      <section className="mt-20">
        <h2 className="mb-8 text-3xl font-black">
          Product Description
        </h2>

        <div className="rounded-3xl border bg-white p-8">
          <div className="whitespace-pre-wrap text-slate-700">
            {product.description}
          </div>
        </div>
      </section>

      {product.demoUrl && (
        <section className="mt-20">
          <h2 className="mb-8 text-3xl font-black">
            Demo
          </h2>

          <div className="rounded-3xl border bg-white p-8">
            <a
              href={
                product.demoUrl
              }
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-purple-600"
            >
              Open Demo →
            </a>
          </div>
        </section>
      )}

      {relatedProducts.length >
        0 && (
        <section className="mt-20">
          <h2 className="mb-8 text-3xl font-black">
            Related Products
          </h2>

          <div className="grid gap-6 md:grid-cols-3">
            {relatedProducts.map(
              (item: any) => (
                <Link
                  key={item.id}
                  href={`/product/${item.id}`}
                  className="overflow-hidden rounded-2xl border bg-white transition hover:shadow-lg"
                >
                  {item.image ? (
                    <img
                      src={
                        item.image
                      }
                      alt={
                        item.title
                      }
                      className="h-40 w-full object-cover"
                    />
                  ) : (
                    <div className="h-40 bg-slate-100" />
                  )}

                  <div className="p-5">
                    <h3 className="font-bold">
                      {
                        item.title
                      }
                    </h3>

                    <div className="mt-3 font-bold text-purple-600">
                      Rp{" "}
                      {Number(
                        item.price ||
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
        </section>
      )}
    </div>
  );
}