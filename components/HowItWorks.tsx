export default function HowItWorks() {
  const steps = [
    {
      number: "01",
      title: "Masukkan Judul",
      desc: "Tulis ide atau keyword yang ingin dibuat."
    },
    {
      number: "02",
      title: "AI Memproses",
      desc: "AI membuat SEO, thumbnail, video atau musik."
    },
    {
      number: "03",
      title: "Download Hasil",
      desc: "Simpan dan gunakan untuk kontenmu."
    }
  ];

  return (
    <section
      id="cara-kerja"
      className="py-20 bg-gray-50"
    >
      <div className="container">

        <div className="text-center mb-12">

          <span className="text-indigo-600 font-semibold">
            CARA KERJA
          </span>

          <h2 className="mt-3 text-3xl md:text-5xl font-bold">
            Hanya 3 Langkah
          </h2>

        </div>

        <div className="grid gap-6 md:grid-cols-3">

          {steps.map((step) => (
            <div
              key={step.number}
              className="bg-white p-6 rounded-3xl shadow-sm"
            >
              <div className="text-indigo-600 text-3xl font-bold mb-4">
                {step.number}
              </div>

              <h3 className="font-bold text-xl mb-2">
                {step.title}
              </h3>

              <p className="text-gray-600">
                {step.desc}
              </p>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}