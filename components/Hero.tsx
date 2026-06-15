export default function Hero() {
  return (
    <section className="relative overflow-hidden">

      <div className="absolute inset-0 bg-gradient-to-b from-indigo-50 via-white to-white"></div>

      <div className="relative container py-12 md:py-24">

        <div className="flex justify-center">
          <div className="px-4 py-2 rounded-full border bg-white shadow-sm text-sm font-medium">
            🚀 AI Tools untuk Creator Indonesia
          </div>
        </div>

        <div className="text-center mt-8">

          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
            Bikin Konten Viral
            <br />
            Dengan AI
          </h1>

          <p className="mt-5 text-gray-600 text-base md:text-xl max-w-xl mx-auto">
            Generate SEO, Thumbnail, Video dan Musik
            dalam satu platform yang cepat, simpel dan hemat biaya.
          </p>

        </div>

        <div className="mt-8 flex flex-col md:flex-row gap-3 justify-center">

          <button className="bg-black text-white px-8 py-4 rounded-2xl font-semibold">
            Mulai Gratis
          </button>

          <button className="border px-8 py-4 rounded-2xl font-semibold bg-white">
            Lihat Demo
          </button>

        </div>

        <div className="mt-12 flex justify-center">

          <div className="w-[280px] md:w-[340px] bg-white rounded-[36px] shadow-2xl border p-4">

            <div className="bg-gray-100 rounded-3xl p-5">

              <div className="flex items-center justify-between mb-4">
                <span className="font-bold">
                  Lumintu AI
                </span>

                <span className="text-green-600 text-sm">
                  Online
                </span>
              </div>

              <div className="space-y-3">

                <div className="bg-white p-3 rounded-xl shadow-sm">
                  SEO Generator
                </div>

                <div className="bg-white p-3 rounded-xl shadow-sm">
                  Thumbnail AI
                </div>

                <div className="bg-white p-3 rounded-xl shadow-sm">
                  Video Generator
                </div>

                <div className="bg-white p-3 rounded-xl shadow-sm">
                  Music Generator
                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}