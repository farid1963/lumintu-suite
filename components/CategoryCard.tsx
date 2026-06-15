import Link from "next/link";

type Props = {
  slug: string;
  title: string;
  count: number;
};

export default function CategoryCard({
  slug,
  title,
  count,
}: Props) {
  return (
    <Link href={`/${slug}`}>
      <div className="bg-white rounded-3xl border p-6 hover:shadow-lg transition">

        <div className="flex justify-between items-start">

          <div>

            <h3 className="text-xl font-bold">
              {title}
            </h3>

            <p className="text-gray-500 mt-2">
              {count}+ Produk
            </p>

          </div>

          <div className="text-2xl">
            →
          </div>

        </div>

      </div>
    </Link>
  );
}