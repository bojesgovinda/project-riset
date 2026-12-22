
import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const zones = [
  {
    id: 1,
    name: "Sport Center & Rusun",
    category: "Olahraga dan Hunian",
    image: "/images/kawasan/zona-01.jpg",
    area: "20.500 m²",
    sections: [
      {
        title: "Sport Center",
        description:
          "Kawasan yang menyediakan berbagai fasilitas untuk menunjang kegiatan olahraga dan kebugaran, meliputi lapangan sepak bola, futsal, basket, jalur jogging, serta area terbuka untuk senam dan aktivitas bersama komunitas.",
      },
      {
        title: "Rusun",
        description:
          "Hunian yang dirancang dengan konsep efisiensi dan penataan ruang yang teratur. Dilengkapi fasilitas penunjang seperti akses air bersih, listrik, serta ruang bersama untuk menciptakan lingkungan tempat tinggal yang nyaman dan mendukung kebutuhan penghuninya.",
      },
    ],
  },
  {
    id: 2,
    name: "Parkir & Progressing",
    category: "Area Parkir dan Pengembangan",
    image: "/images/kawasan/zona-02.jpg",
    area: "10.500 m²",
    sections: [
      {
        title: "Area Parkir",
        description:
          "Area yang disediakan untuk memarkir berbagai jenis kendaraan, seperti mobil, sepeda motor, dan kendaraan operasional. Penataan area ini bertujuan agar kendaraan tersusun rapi, mudah diakses, serta tidak menghambat aktivitas pengunjung maupun kegiatan di sekitar kawasan.",
      },
      {
        title: "Progressing",
        description:
          "Area yang digunakan untuk melakukan berbagai kegiatan persiapan dan pemeriksaan sebelum memasuki area utama. Tempat ini berfungsi untuk memastikan segala kebutuhan dan proses pendukung telah siap sehingga kegiatan di kawasan dapat berjalan dengan lancar.",
      },
    ],
  },
  {
    id: 3,
    name: "Stable Kuda & Grazing Area",
    category: "Peternakan dan Edukasi",
    image: "/images/kawasan/zona-03.jpg",
    area: "17.800 m²",
    sections: [
      {
        title: "Stable Kuda",
        description:
          "Bangunan khusus yang digunakan sebagai tempat tinggal dan beristirahat bagi kuda. Dilengkapi dengan fasilitas seperti tempat makan, tempat minum, dan area perawatan untuk menjaga kesehatan serta kenyamanan kuda, sekaligus melindunginya dari panas dan hujan.",
      },
      {
        title: "Grazing Area",
        description:
          "Area padang rumput terbuka yang menjadi tempat kuda mencari makan dan bergerak bebas. Selain menyediakan sumber makanan alami, area ini juga memberikan ruang bagi kuda untuk beraktivitas, menjaga kebugaran tubuh, dan mendukung kesehatannya.",
      },
    ],
  },
  {
    id: 4,
    name: "Peternakan Sapi, Ayam & Kambing",
    category: "Peternakan",
    image: "/images/kawasan/zona-04.jpeg",
    area: "27.050 m²",
    sections: [
      {
        title: "Peternakan Sapi",
        description:
          "Kawasan yang digunakan untuk memelihara dan merawat sapi dengan menyediakan fasilitas pendukung, seperti kandang, tempat pakan, dan tempat minum. Area ini dirancang untuk menjaga kesehatan dan kenyamanan ternak serta mendukung kegiatan peternakan, mulai dari pemberian pakan hingga perawatan sehari-hari.",
      },
      {
        title: "Peternakan Ayam & Kambing",
        description:
          "Kawasan yang menjadi tempat pemeliharaan ayam dan kambing dengan fasilitas kandang serta area pendukung sesuai kebutuhan masing-masing ternak. Kegiatan di area ini meliputi pemberian pakan, perawatan, dan pemantauan kesehatan untuk menjaga kondisi ternak agar tetap sehat dan terawat.",
      },
    ],
  },
  {
    id: 5,
    name: "Pertanian & Agroteknopark",
    category: "Pertanian dan Teknologi",
    image: "/images/kawasan/zona-05.jpg",
    area: "45.292 m²",
    sections: [
      {
        title: "Pertanian",
        description:
          "Kawasan yang digunakan untuk kegiatan bercocok tanam, mulai dari proses penanaman hingga pemeliharaan tanaman. Area ini mendukung kegiatan produksi pertanian sekaligus menjadi bagian dari upaya penghijauan dan pemanfaatan lahan secara produktif.",
      },
      {
        title: "Agroteknopark",
        description:
          "Kawasan yang menggabungkan kegiatan pertanian, pendidikan, penelitian, dan pengembangan teknologi. Area ini menjadi tempat untuk mengenal serta mempelajari penerapan teknologi dan metode pertanian modern guna menghasilkan proses budidaya yang lebih efektif dan inovatif.",
      },
    ],
  },
  {
    id: 6,
    name: "Plaza Utama",
    category: "Pusat Kawasan",
    image: "/images/kawasan/zona-06.jpg",
    area: "20.500 m²",
    description:
      "Ruang terbuka yang berfungsi sebagai pusat aktivitas dan tempat berkumpul bagi pengunjung. Dilengkapi dengan jalur pejalan kaki, tempat duduk, taman, serta pencahayaan yang nyaman. Area ini menjadi tempat untuk bersantai, berinteraksi, dan menikmati suasana kawasan sekaligus menghubungkan berbagai fasilitas di sekitarnya.",
  },
  {
    id: 7,
    name: "Utilitas & Pemeliharaan",
    category: "Infrastruktur Kawasan",
    image: "/images/kawasan/zona-07.jpg",
    area: "8.083 m²",
    sections: [
      {
        title: "Utilitas",
        description:
          "Kawasan yang menyediakan berbagai fasilitas pendukung untuk memenuhi kebutuhan operasional, seperti jaringan listrik, pasokan air bersih, saluran drainase, dan pengelolaan limbah. Area ini juga mendukung penggunaan energi ramah lingkungan guna menjaga kelancaran aktivitas serta keberlanjutan lingkungan kawasan.",
      },
      {
        title: "Pemeliharaan",
        description:
          "Kawasan yang digunakan untuk mendukung kegiatan perawatan dan perbaikan fasilitas. Area ini mencakup penyimpanan peralatan, pemeriksaan rutin, serta perbaikan sarana dan prasarana agar seluruh fasilitas tetap terjaga, aman, dan dapat digunakan dengan baik.",
      },
    ],
  },
  {
    id: 8,
    name: "Camping Ground & Lodge",
    category: "Wisata dan Penginapan",
    image: "/images/kawasan/zona-08.jpg",
    area: "39.205 m²",
    sections: [
      {
        title: "Camping Ground",
        description:
          "Kawasan terbuka yang disediakan untuk kegiatan berkemah dan menikmati suasana alam. Area ini menjadi tempat bagi pengunjung untuk melakukan aktivitas luar ruangan, bersantai, serta mengenal lingkungan sekitar melalui pengalaman wisata alam.",
      },
      {
        title: "Lodge",
        description:
          "Fasilitas penginapan yang disediakan bagi pengunjung untuk beristirahat dan menginap selama berada di kawasan. Area ini dirancang untuk memberikan kenyamanan dengan fasilitas pendukung yang menunjang kebutuhan pengunjung selama menginap.",
      },
    ],
  },
  {
    id: 9,
    name: "Konservasi",
    category: "Lingkungan",
    image: "/images/kawasan/zona-09.jpg",
    area: "10.500 m²",
    description:
      "Kawasan yang diperuntukkan bagi perlindungan dan pelestarian lingkungan alam, termasuk berbagai jenis tumbuhan, satwa, dan ekosistem di dalamnya. Area ini juga menjadi sarana edukasi bagi pengunjung untuk mengenal keanekaragaman hayati serta pentingnya menjaga kelestarian alam.",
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

  // NAVIGASI KAWASAN SEBELUMNYA
  const handlePrevious = () => {
    setActiveIndex(
      (current) => (current - 1 + zones.length) % zones.length,
    );
  };

  // NAVIGASI KAWASAN SELANJUTNYA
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
              EKSPLORASI KAWASAN AL-AMIN
            </p>

            <h1 className="mt-4 max-w-3xl text-2xl font-bold leading-tight text-white sm:mt-5 sm:text-3xl md:text-4xl lg:text-5xl">
              Eksplorasi Setiap Kawasan
              <br />
              yang Tersedia Secara Virtual
            </h1>

            <p className="mt-4 max-w-xl text-xs leading-6 text-white/85 sm:mt-5 sm:text-sm sm:leading-7 md:text-base">
              Rasakan pengalaman menjelajahi kawasan peternakan secara
              virtual melalui dunia digital Roblox.
            </p>
          </div>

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
                  heroIndex === index
                    ? "w-8 bg-accent sm:w-10"
                    : "w-4 bg-white/50 hover:bg-white sm:w-5"
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* AREA EXPLORATION */}
      <section
        id="jelajahi-zona"
        className="mx-auto w-full max-w-[1320px] px-4 pb-12 pt-4 sm:px-6 lg:px-10 lg:pb-16"
      >
        {/* SECTION TITLE */}
        <div className="mb-6">
          <p className="text-xs font-bold tracking-[3px] text-accent">
            EXPLORE OUR AREA
          </p>

          <h2 className="mt-2 text-2xl font-bold text-primary md:text-3xl">
            Peta Kawasan
          </h2>

          <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
            Pilih kawasan untuk mengenal fasilitas, aktivitas, serta berbagai
            pengalaman yang tersedia di AL AMIN Science Techno Park.
          </p>
        </div>

        {/* LEFT LIST & RIGHT DETAIL */}
        <div className="grid grid-cols-1 items-start gap-5 sm:gap-6 xl:grid-cols-[0.9fr_1.4fr]">
          {/* LEFT: AREA BUTTON LIST */}
          <div className="w-full rounded-2xl border border-border bg-surface p-3 sm:p-4 md:p-5">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-base font-bold text-primary">
                Daftar Kawasan
              </h3>

              <span className="rounded-full bg-background px-3 py-1.5 text-[11px] font-bold text-muted">
                9 KAWASAN
              </span>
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
                        isActive
                          ? "bg-accent text-primary"
                          : "bg-white text-muted"
                      }`}
                    >
                      {zone.id}
                    </span>

                    <span className="min-w-0 flex-1">
                      <span
                        className={`block text-[13px] font-bold leading-5 ${
                          isActive ? "text-white" : "text-primary"
                        }`}
                      >
                        {zone.name}
                      </span>

                      <span
                        className={`mt-0.5 block text-[10px] ${
                          isActive ? "text-white/65" : "text-muted"
                        }`}
                      >
                        {zone.category}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* RIGHT: AREA DETAIL */}
          <div
            key={activeZone.id}
            className="w-full overflow-hidden rounded-2xl border border-border bg-surface"
          >
            {/* AREA IMAGE */}
            <div className="relative h-[200px] overflow-hidden bg-background sm:h-[260px] lg:h-[320px]">
              <img
                src={activeZone.image}
                alt={activeZone.name}
                className="h-full w-full object-cover"
              />
            </div>

            {/* AREA INFORMATION */}
            <div className="p-4 sm:p-5 md:p-7">
              {/* CATEGORY */}
              <p className="text-[11px] font-bold tracking-[2px] text-accent">
                {activeZone.category}
              </p>

              {/* AREA TITLE */}
              <h3 className="mt-2 text-xl font-bold text-primary md:text-2xl">
                {activeZone.name}
              </h3>

              {/* LUAS TOTAL KAWASAN */}
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <span className="text-sm font-semibold text-muted">
                  Luas Total Kawasan:
                </span>

                <span className="rounded-lg bg-accent/15 px-3 py-1.5 text-sm font-bold text-primary">
                  {activeZone.area || "Belum tersedia"}
                </span>
              </div>

              {/* DESKRIPSI SUBKAWASAN */}
              {activeZone.sections ? (
                <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {activeZone.sections.map((section, index) => (
                    <div
                      key={index}
                      className="rounded-xl border border-border bg-background p-4"
                    >
                      <h4 className="text-sm font-bold text-primary">
                        {section.title}
                      </h4>

                      <p className="mt-2 text-xs leading-6 text-muted md:text-sm">
                        {section.description}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="mt-5 rounded-xl border border-border bg-background p-4">
                  <p className="text-sm leading-7 text-muted">
                    {activeZone.description}
                  </p>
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

                <span className="text-xs font-bold text-muted">
                  {activeIndex + 1} / 9
                </span>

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

      {/* FOOTER */}
      <Footer />
    </main>
  );
}

export default PetaKawasan;
