export default function Pricing() {
  const plans = [
    {
      name: "Gratis",
      price: "Rp0",
      features: [
        "10 Generate SEO",
        "5 Thumbnail",
        "1 Video AI",
      ],
      highlight: false,
    },
    {
      name: "Pro",
      price: "Rp99.000",
      features: [
        "SEO Unlimited",
        "Thumbnail Unlimited",
        "Video AI Unlimited",
        "Music AI Unlimited",
      ],
      highlight: true,
    },
    {
      name: "Bisnis",
      price: "Rp299.000",
      features: [
        "Semua Fitur Pro",
        "Multi User",
        "Prioritas Server",
        "API Access",
      ],
      highlight: false,
    },
  ];

  return (
    <section id="harga" className="py-20 bg-white">
      <div className="container">

        <div className="text-center mb-12">
          <span className="text-indigo-600 font-semibold">
            HARGA
          </span>

          <h2 className="mt-3 text-3xl md:text-5xl font-bold">
            Pilih Paket Terbaik
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">

          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-3xl p-8 border ${
                plan.highlight
                  ? "bg-black text-white scale-105"
                  : "bg-white"
              }`}
            >
              <h3 className="text-2xl font-bold">
                {plan.name}
              </h3>

              <div className="text-4xl font-extrabold mt-4">
                {plan.price}
              </div>

              <div className="mt-6 space-y-3">
                {plan.features.map((feature) => (
                  <div key={feature}>
                    ✓ {feature}
                  </div>
                ))}
              </div>

              <button
                className={`mt-8 w-full py-3 rounded-xl ${
                  plan.highlight
                    ? "bg-white text-black"
                    : "bg-black text-white"
                }`}
              >
                Pilih Paket
              </button>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}