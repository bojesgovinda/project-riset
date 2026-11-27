import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const zones = [
  {
    id: 1,
    name: "Sport Center & Rusun",
    category: "Olahraga dan Hunian",
    image: "/images/kawasan/zona-01.jpg",
    sections: [
      {
        title: "Sport Center",
        description:
          "Area yang mendukung aktivitas olahraga dan kegiatan bersama di lingkungan AL AMIN Science Techno Park.",
      },
      {
        title: "Rusun",
        description:
          "Area rumah susun yang menjadi bagian dari fasilitas hunian di lingkungan kawasan AL AMIN Science Techno Park.",
      },
    ],
  },
  {
    id: 2,
    name: "Parkir & Progressing",
    category: "Area Parkir dan Pengembangan",
    image: "/images/kawasan/zona-02.jpg",
    sections: [
      {
        title: "Area Parkir",
        description: "Area yang berfungsi menunjang akses dan mobilitas pengunjung maupun pengguna fasilitas kawasan.",
      },
      {
        title: "Progressing",
        description:
          "Area yang berkaitan dengan proses pengembangan lingkungan dan fasilitas di kawasan AL AMIN Science Techno Park.",
      },
    ],
  },
  {
    id: 3,
    name: "Stable Kuda & Grazing Area",
    category: "Peternakan dan Edukasi",
    image: "/images/kawasan/zona-03.jpg",
    sections: [
      {
        title: "Stable Kuda",
        description: "Area yang mendukung pemeliharaan dan penempatan kuda sebagai bagian dari lingkungan peternakan.",
      },
      {
        title: "Grazing Area",
        description: "Area penggembalaan yang mendukung aktivitas kuda di lingkungan peternakan.",
      },
    ],
  },
  {
    id: 4,
    name: "Peternakan Sapi, Ayam & Kambing",
    category: "Peternakan",
    image: "/images/kawasan/zona-04.jpg",
    sections: [
      {
        title: "Peternakan Sapi",
        description:
          "Area yang diperuntukkan bagi kegiatan pemeliharaan sapi dan pengenalan aktivitas peternakan sapi.",
      },
      {
        title: "Peternakan Ayam & Kambing",
        description:
          "Area yang mendukung kegiatan pemeliharaan ayam dan kambing sebagai bagian dari sektor peternakan.",
      },
    ],
  },
  {
    id: 5,
    name: "Pertanian & Agroteknopark",
    category: "Pertanian dan Teknologi",
    image: "/images/kawasan/zona-05.jpg",
    sections: [
      {
        title: "Pertanian",
        description:
          "Area untuk mengenal kegiatan pertanian serta potensi pembelajaran yang berkaitan dengan tanaman dan lingkungan.",
      },
      {
        title: "Agroteknopark",
        description: "Area yang berkaitan dengan pengembangan dan pengenalan teknologi di bidang pertanian.",
      },
    ],
  },
  {
    id: 6,
    name: "Plaza Utama",
    category: "Pusat Kawasan",
    image: "/images/kawasan/zona-06.jpg",
    description:
      "Plaza utama merupakan area pusat kawasan yang dapat menjadi ruang berkumpul, titik orientasi pengunjung, serta tempat berlangsungnya berbagai aktivitas di AL AMIN Science Techno Park.",
  },
  {
    id: 7,
    name: "Utilitas & Pemeliharaan",
    category: "Infrastruktur Kawasan",
    image: "/images/kawasan/zona-07.jpg",
    sections: [
      {
        title: "Utilitas",
        description: "Area yang mendukung kebutuhan utilitas dan operasional fasilitas di lingkungan kawasan.",
      },
      {
        title: "Pemeliharaan",
        description: "Area yang berkaitan dengan kegiatan pemeliharaan fasilitas dan lingkungan kawasan.",
      },
    ],
  },
  {
    id: 8,
    name: "Camping Ground & Lodge",
    category: "Wisata dan Penginapan",
    image: "/images/kawasan/zona-08.jpg",
    sections: [
      {
        title: "Camping Ground",
        description: "Area yang mendukung kegiatan rekreasi dan berkemah di lingkungan alam kawasan.",
      },
      {
        title: "Lodge",
        description: "Area penginapan yang menjadi bagian dari fasilitas pendukung kegiatan pengunjung.",
      },
    ],
  },
  {
    id: 9,
    name: "Konservasi",
    category: "Lingkungan",
    image: "/images/kawasan/zona-09.jpg",
    description:
      "Kawasan konservasi merupakan area yang mendukung pelestarian lingkungan, keberadaan vegetasi, serta upaya menjaga keseimbangan ekosistem di kawasan AL AMIN Science Techno Park.",
  },
];

function PetaKawasan() {
  // STATE HERO SLIDER
  const [heroIndex, setHeroIndex] = useState(0);

  // STATE PILIHAN KAWASAN
  const [activeIndex, setActiveIndex] = useState(0);

  const heroZone = zones[heroIndex];
  const activeZone = zones[activeIndex];

  // HERO BERGANTI OTOMATIS SETIAP 3 DETIK
  useEffect(() => {
    const timer = setInterval(() => {
      setHeroIndex((current) => (current + 1) % zones.length);
    }, 3000);

    return () => clearInterval(timer);
  }, []);

  // NAVIGASI KAWASAN SECARA MANUAL
  const handlePrevious = () => {
    setActiveIndex((current) => (current - 1 + zones.length) % zones.length);
  };

  const handleNext = () => {
    setActiveIndex((current) => (current + 1) % zones.length);
  };

  return (
    <main className="flex min-h-screen flex-col bg-background">
      <Navbar />

      {/* HERO SLIDER */}
      <section className="mx-auto w-full max-w-[1440px] px-4 pb-12 pt-0 sm:px-6 sm:pb-16 lg:px-16">
        <div className="relative h-[360px] overflow-hidden rounded-2xl bg-primary sm:h-[380px] lg:h-[400px]">
          {/* FOTO SLIDE HERO */}
          <img
            key={heroZone.id}
            src={heroZone.image}
            alt={heroZone.name}
            className="absolute inset-0 h-full w-full object-cover"
          />

          {/* OVERLAY */}
          <div className="absolute inset-0 bg-gradient-to-b from-primary/65 via-primary/55 to-primary/70" />

          {/* HERO TEXT */}
<div className="relative z-10 flex h-full w-full flex-col items-start justify-center px-6 pb-8 text-left sm:px-10 lg:px-12">

  <p className="text-[10px] font-bold tracking-[0.18em] text-accent sm:text-xs sm:tracking-[0.2em]">
    SCIENCE TECHNO PARK AL-AMIN
  </p>

  <h1 className="mt-4 max-w-3xl text-2xl font-bold leading-tight text-white sm:mt-5 sm:text-3xl md:text-4xl lg:text-5xl">
    Mengenal Lebih Dekat
    <br />
    Kawasan Al-Amin
    <br />
    Techno Park
  </h1>

  <p className="mt-4 max-w-xl text-xs leading-6 text-white/85 sm:mt-5 sm:text-sm sm:leading-7 md:text-base">
    Mari jelajahi setiap sudut area kami, sembilan kawasan dengan
    beragam pengalaman menarik.
  </p>
</div>

          {/* SLIDE INDICATOR HERO */}
          {/* SLIDE INDICATOR HERO */}
<div className="absolute bottom-5 left-6 right-6 z-20 flex items-center justify-start gap-1.5 sm:bottom-6 sm:left-10 sm:right-10 lg:left-12 lg:right-12">
            {zones.map((zone, index) => (
              <button
                key={zone.id}
                type="button"
                aria-label={`Tampilkan slide ${index + 1}`}
                aria-pressed={heroIndex === index}
                onClick={() => setHeroIndex(index)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  heroIndex === index ? "w-8 bg-accent sm:w-10" : "w-4 bg-white/50 hover:bg-white sm:w-5"
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* AREA EXPLORATION */}
      <section id="jelajahi-zona" className="mx-auto w-full max-w-[1320px] px-4 pb-12 pt-4 sm:px-6 lg:px-10 lg:pb-16">
        <div className="mb-6">
          <p className="text-xs font-bold tracking-[3px] text-accent">EXPLORE OUR AREA</p>

          <h2 className="mt-2 text-2xl font-bold text-primary md:text-3xl">Peta Kawasan</h2>

          <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
            Pilih kawasan untuk mengenal fasilitas, aktivitas, serta berbagai pengalaman yang tersedia di AL AMIN
            Science Techno Park.
          </p>
        </div>

        {/* LEFT LIST & RIGHT DETAIL */}
        <div className="grid grid-cols-1 items-start gap-5 sm:gap-6 xl:grid-cols-[0.9fr_1.4fr]">
          {/* LEFT: AREA BUTTON LIST */}
          <div className="w-full rounded-2xl border border-border bg-surface p-3 sm:p-4 md:p-5">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-base font-bold text-primary">Daftar Kawasan</h3>

              <span className="rounded-full bg-background px-3 py-1.5 text-[11px] font-bold text-muted">9 KAWASAN</span>
            </div>

            <div className="flex flex-col gap-1.5">
              {zones.map((zone, index) => {
                const isActive = activeIndex === index;

                return (
                  <button
                    key={zone.id}
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    aria-pressed={isActive}
                    className={`flex min-h-[60px] w-full items-center gap-3 rounded-lg border px-3 py-2.5 text-left transition-all duration-300 ${
                      isActive
                        ? "border-primary bg-primary shadow-sm"
                        : "border-border bg-background hover:border-accent"
                    }`}
                  >
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-xs font-bold ${
                        isActive ? "bg-accent text-primary" : "bg-white text-muted"
                      }`}
                    >
                      {zone.id}
                    </span>

                    <span className="min-w-0 flex-1">
                      <span
                        className={`block text-[13px] font-bold leading-5 ${isActive ? "text-white" : "text-primary"}`}
                      >
                        {zone.name}
                      </span>

                      <span className={`mt-0.5 block text-[10px] ${isActive ? "text-white/65" : "text-muted"}`}>
                        {zone.category}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* RIGHT: AREA DETAIL */}
          <div key={activeZone.id} className="w-full overflow-hidden rounded-2xl border border-border bg-surface">
            {/* AREA IMAGE */}
            <div className="relative h-[200px] overflow-hidden bg-background sm:h-[260px] lg:h-[320px]">
              <img src={activeZone.image} alt={activeZone.name} className="h-full w-full object-cover" />
            </div>

            {/* AREA INFORMATION */}
            <div className="p-4 sm:p-5 md:p-7">
              <p className="text-[11px] font-bold tracking-[2px] text-accent">{activeZone.category}</p>

              <h3 className="mt-2 text-xl font-bold text-primary md:text-2xl">{activeZone.name}</h3>

              {/* DESKRIPSI KAWASAN */}
              {activeZone.sections ? (
                <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {activeZone.sections.map((section, index) => (
                    <div key={index} className="rounded-xl border border-border bg-background p-4">
                      <h4 className="text-sm font-bold text-primary">{section.title}</h4>

                      <p className="mt-2 text-xs leading-6 text-muted md:text-sm">{section.description}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="mt-5 rounded-xl border border-border bg-background p-4">
                  <p className="text-sm leading-7 text-muted">{activeZone.description}</p>
                </div>
              )}

              {/* MANUAL AREA NAVIGATION */}
              <div className="mt-6 flex items-center justify-between border-t border-border pt-5">
                <button
                  type="button"
                  onClick={handlePrevious}
                  className="rounded-full border border-border px-4 py-2.5 text-[11px] font-bold text-primary transition hover:bg-background"
                >
                  Sebelumnya
                </button>

                <span className="text-xs font-bold text-muted">{activeIndex + 1} / 9</span>

                <button
                  type="button"
                  onClick={handleNext}
                  className="rounded-full bg-primary px-4 py-2.5 text-[11px] font-bold text-white transition hover:bg-primary/90"
                >
                  Selanjutnya
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

export default PetaKawasan;
