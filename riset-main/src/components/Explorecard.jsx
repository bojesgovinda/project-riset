
const exploreItems = [
  {
    number: "1",
    category: "PETA KAWASAN",
    title: "Jelajahi Sembilan Zona",
    description:
      "Kenali berbagai area dan potensi yang terdapat di kawasan AL AMIN Science Techno Park.",
    link: "/peta-kawasan",
    highlight: true,
  },
  {
    number: "2",
    category: "FOKUS VISUALISASI",
    title: "Sektor Peternakan",
    description:
      "Kenali lingkungan dan gambaran kawasan peternakan yang menjadi fokus visualisasi proyek.",
    link: "/peta-kawasan",
    highlight: false,
  },
  {
    number: "3",
    category: "VIRTUAL TOUR",
    title: "Eksplorasi Virtual",
    description:
      "Jelajahi replika virtual kawasan AL AMIN Science Techno Park melalui Roblox.",
    link: "#kunjungan",
    highlight: false,
  },
];

function ExploreCard() {
  return (
    <section className="mx-auto w-full max-w-[1440px] px-4 py-14 lg:px-16 lg:py-20">

      {/* JUDUL SECTION */}
      <div className="mb-8 max-w-2xl">
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-accent">
          Temukan Lebih Banyak
        </p>

        <h2 className="text-2xl font-bold tracking-tight text-primary md:text-3xl">
          Mulai Eksplorasi Kawasan
        </h2>

        <p className="mt-3 text-sm leading-7 text-muted md:text-base">
          Temukan berbagai informasi mengenai kawasan, kenali sektor
          peternakan, dan jelajahi pengalaman virtual AL AMIN Science
          Techno Park.
        </p>
      </div>

      {/* DAFTAR KARTU */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {exploreItems.map((item) => (
          <a
            key={item.number}
            href={item.link}
            className={`
              group relative flex min-h-[220px] flex-col justify-between
              overflow-hidden rounded-2xl border p-6
              transition-all duration-300 hover:-translate-y-1
              hover:shadow-lg
              ${
                item.highlight
                  ? "border-primary bg-primary text-white"
                  : "border-border bg-surface text-text hover:border-accent"
              }
            `}
          >
            <div className="flex items-center justify-between">
              <span
                className={`text-xs font-bold tracking-widest ${
                  item.highlight ? "text-accent" : "text-muted"
                }`}
              >
                {item.number}
              </span>

              <span
                className={`text-lg transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 ${
                  item.highlight ? "text-accent" : "text-primary"
                }`}
              >
                ↗
              </span>
            </div>

            <div className="mt-10">
              <p
                className={`mb-2 text-[10px] font-bold tracking-[0.15em] ${
                  item.highlight ? "text-white/60" : "text-muted"
                }`}
              >
                {item.category}
              </p>

              <h3 className="text-lg font-bold">
                {item.title}
              </h3>

              <p
                className={`mt-3 text-xs leading-relaxed ${
                  item.highlight ? "text-white/70" : "text-muted"
                }`}
              >
                {item.description}
              </p>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}

export default ExploreCard;
