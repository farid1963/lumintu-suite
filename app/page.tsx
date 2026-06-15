import Link from "next/link";
import { getProducts } from "@/lib/product-service";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  let products: any[] = [];

  try {
    products = await getProducts();
  } catch (error) {
    console.error(
      "[HOME_PAGE_PRODUCTS_ERROR]",
      error
    );

    products = [];
  }

  return (
    <main>
      <section className="bg-gradient-to-b from-purple-50 to-white">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <div className="mx-auto max-w-4xl text-center">
            <span className="rounded-full border border-purple-200 bg-purple-100 px-4 py-2 text-sm font-semibold text-purple-700">
              Premium Automation Marketplace
            </span>

            <h1 className="mt-8 text-5xl font-black leading-tight md:text-7xl">
              Automation Tools
              <span className="block text-purple-600">
                For Content Creators
              </span>
            </h1>

            <p className="mx-auto mt-8 max-w-2xl text-lg text-slate-600 md:text-xl">
              Temukan Source Code, AI Tools, YouTube Automation,
              TikTok Automation, Pinterest Automation, dan berbagai
              tools digital premium untuk meningkatkan produktivitas.
            </p>

            <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
              <Link
                href="/products"
                className="rounded-2xl bg-purple-600 px-8 py-4 font-bold text-white transition hover:bg-purple-700"
              >
                Browse Products
              </Link>

              <Link
                href="/member"
                className="rounded-2xl border border-slate-300 px-8 py-4 font-bold transition hover:bg-slate-100"
              >
                Member Area
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-10 flex items-center justify-between">
            <div>
              <h2 className="text-4xl font-black">
                Latest Products
              </h2>

              <p className="mt-2 text-slate-500">
                Produk terbaru dari marketplace
              </p>
            </div>

            <Link
              href="/products"
              className="font-bold text-purple-600"
            >
              View All →
            </Link>
          </div>

          {products.length === 0 ? (
            <div className="rounded-3xl border p-10 text-center text-slate-500">
              Belum ada produk.
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-3">
              {products
                .slice(0, 6)
                .map((product: any) => (
                  <Link
                    key={product.id}
                    href={`/product/${product.id}`}
                    className="overflow-hidden rounded-3xl border bg-white transition hover:shadow-lg"
                  >
                    {product.image ? (
                      <img
                        src={product.image}
                        alt={product.title}
                        className="h-52 w-full object-cover"
                      />
                    ) : (
                      <div className="h-52 bg-slate-100" />
                    )}

                    <div className="p-6">
                      <div className="mb-2 text-sm font-semibold uppercase text-purple-600">
                        {product.category}
                      </div>

                      <h3 className="text-xl font-bold">
                        {product.title}
                      </h3>

                      <p className="mt-3 line-clamp-2 text-sm text-slate-600">
                        {product.shortDescription}
                      </p>

                      <div className="mt-5 flex items-center justify-between">
                        <span className="text-xl font-black">
                          Rp{" "}
                          {Number(
                            product.price || 0
                          ).toLocaleString(
                            "id-ID"
                          )}
                        </span>

                        <span className="font-semibold text-purple-600">
                          Detail →
                        </span>
                      </div>
                    </div>
                  </Link>
                ))}
            </div>
          )}
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-3xl border p-8">
              <div className="text-4xl">🚀</div>
              <h3 className="mt-4 text-xl font-bold">
                Automation Tools
              </h3>
              <p className="mt-2 text-slate-600">
                Tool otomatis untuk YouTube, TikTok, Pinterest,
                Instagram dan platform lainnya.
              </p>
            </div>

            <div className="rounded-3xl border p-8">
              <div className="text-4xl">🤖</div>
              <h3 className="mt-4 text-xl font-bold">
                AI Powered
              </h3>
              <p className="mt-2 text-slate-600">
                Integrasi AI untuk SEO, Thumbnail, Content
                Generation dan Workflow Automation.
              </p>
            </div>

            <div className="rounded-3xl border p-8">
              <div className="text-4xl">💎</div>
              <h3 className="mt-4 text-xl font-bold">
                Premium Source Code
              </h3>
              <p className="mt-2 text-slate-600">
                Source code siap pakai untuk bisnis digital,
                marketplace, automation dan AI projects.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <h2 className="text-4xl font-black">
            Siap Meningkatkan Produktivitas?
          </h2>

          <p className="mt-4 text-lg text-slate-600">
            Temukan tools terbaik untuk mempercepat workflow dan
            mengembangkan bisnis digital Anda.
          </p>

          <Link
            href="/products"
            className="mt-8 inline-block rounded-2xl bg-purple-600 px-8 py-4 font-bold text-white"
          >
            Explore Marketplace
          </Link>
        </div>
      </section>
    </main>
  );
}