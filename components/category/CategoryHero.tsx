type Props = {
  title: string;
  total: number;
};

export default function CategoryHero({
  title,
  total,
}: Props) {
  return (
    <div className="bg-white rounded-3xl border p-8 mb-8">

      <div className="flex justify-between items-center">

        <div>

          <h1 className="text-4xl font-bold">
            {title}
          </h1>

          <p className="text-gray-500 mt-3">
            {total} Produk Tersedia
          </p>

        </div>

        <div className="hidden md:block">

          <button className="bg-violet-600 text-white px-6 py-3 rounded-xl">
            Gabung Member
          </button>

        </div>

      </div>

    </div>
  );
}