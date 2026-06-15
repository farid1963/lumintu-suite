export default function Features() {
  const features = [
    {
      icon: "🚀",
      title: "SEO Generator",
      desc: "Judul, deskripsi dan hashtag SEO otomatis."
    },
    {
      icon: "🎨",
      title: "Thumbnail AI",
      desc: "Generate thumbnail viral dalam hitungan detik."
    },
    {
      icon: "🎬",
      title: "Video AI",
      desc: "Buat video pendek siap upload ke sosial media."
    },
    {
      icon: "🎵",
      title: "Music AI",
      desc: "Ciptakan lagu dan backsound tanpa ribet."
    }
  ];

  return (
    <section
      id="fitur"
      className="py-16 md:py-24 bg-white"
    >
      <div className="container">

        <div className="text-center mb-12">

          <span className="text-indigo-600 font-semibold">
            FITUR UNGGULAN
          </span>

          <h2 className="mt-3 text-3xl md:text-5xl font-bold">
            Semua Tools Dalam
            <br />
            Satu Platform
          </h2>

        </div>

        <div className="grid gap-5 md:grid-cols-2">

          {features.map((item, index) => (
            <div
              key={index}
              className="group bg-white border rounded-3xl p-6 shadow-sm hover:shadow-xl transition-all duration-300"
            >
              <div className="text-5xl mb-4">
                {item.icon}
              </div>

              <h3 className="text-xl font-bold mb-2">
                {item.title}
              </h3>

              <p className="text-gray-600">
                {item.desc}
              </p>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}