type Category = {
  id?: number;
  name: string;
  slug: string;
  description?: string;
};

type Props = {
  categories: Category[];
};

export default function CategoryGrid({
  categories,
}: Props) {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {categories.map((category) => (
        <div
          key={category.slug}
          className="rounded-2xl border bg-white p-6"
        >
          <h3 className="text-xl font-bold">
            {category.name}
          </h3>

          <p className="mt-2 text-gray-500">
            {category.description || ""}
          </p>
        </div>
      ))}
    </div>
  );
}