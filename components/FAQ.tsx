export default function FAQ() {
  const items = [
    {
      q: "Apakah ada paket gratis?",
      a: "Ya, tersedia paket gratis untuk mencoba fitur."
    },
    {
      q: "Apakah bisa digunakan di HP?",
      a: "Bisa, seluruh platform dibuat mobile-first."
    },
    {
      q: "Apakah ada batas penggunaan?",
      a: "Tergantung paket yang dipilih."
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="container">

        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold">
            Pertanyaan Umum
          </h2>
        </div>

        <div className="max-w-3xl mx-auto space-y-4">

          {items.map((item, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-2xl border"
            >
              <h3 className="font-bold mb-2">
                {item.q}
              </h3>

              <p className="text-gray-600">
                {item.a}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}