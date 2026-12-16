
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";

const facilities = [
  {
    number: "1",
    name: "Rusun",
    category: "HUNIAN",
    image: "/images/kawasan/zona-01.jpg",
    description:
      "Area olahraga dan hunian yang dirancang untuk mendukung aktivitas, kenyamanan, serta kebutuhan pengunjung dan pengelola.",
  },
  {
    number: "2",
    name: "Laboratorium",
    category: "LABORATORIUM",
    image: "/images/kawasan/zona-02.jpg",
    description:
      "Area parkir yang disediakan untuk menunjang aksesibilitas dan kenyamanan pengunjung saat berada di kawasan.",
  },
  {
    number: "3",
    name: "Perpustakaan",
    category: "PERPUSTAKAAN",
    image: "/images/kawasan/zona-03.jpg",
    description:
      "Area kandang kuda dan padang penggembalaan untuk mengenal lingkungan peternakan serta aktivitas pemeliharaan kuda.",
  },
  {
    number: "4",
    name: "Perkebunan",
    category: "PERKEBUNAN",
    image: "/images/kawasan/zona-04.jpg",
    description:
      "Kawasan peternakan untuk mengenal pemeliharaan dan pengelolaan berbagai jenis hewan ternak.",
  },
  {
    number: "5",
    name: "Peternakan",
    category: "PETERNAKAN",
    image: "/images/kawasan/zona-05.jpg",
    description:
      "Area pertanian dan agroteknopark sebagai ruang edukasi untuk mengenal tanaman, proses pertanian, serta inovasi agrikultur.",
  },
  {
    number: "6",
    name: "Camping",
    category: "CAMPING",
    image: "/images/kawasan/zona-06.jpg",
    description:
      "Ruang terbuka utama yang menjadi titik berkumpul, bersantai, dan beraktivitas bersama di kawasan Science Techno Park.",
  },
  {
    number: "7",
    name: "Learning Hub",
    category: "Tempat Belajar",
    image: "/images/kawasan/zona-07.jpg",
    description:
      "Area pendukung operasional kawasan yang berperan dalam menjaga fungsi, pemeliharaan, dan keberlangsungan fasilitas.",
  },
  {
    number: "8",
    name: "Comunity Hub",
    category: "Komunitas",
    image: "/images/kawasan/zona-08.jpg",
    description:
      "Area camping dan lodge yang menawarkan pengalaman menikmati alam serta kegiatan rekreasi dan penginapan.",
  },
  {
    number: "9",
    name: "Public Service Area",
    category: "LINGKUNGAN",
    image: "/images/kawasan/zona-09.jpg",
    description:
      "Area konservasi yang mendukung pelestarian lingkungan, keanekaragaman hayati, dan pembelajaran mengenai alam.",
  },
];

function Fasilitas() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      {/* HERO SECTION */}
      <section className="mx-auto w-full max-w-[1440px] px-6 pb-16 pt-0 lg:px-16">
        <div className="overflow-hidden rounded-2xl bg-primary p-6 md:p-10 lg:p-12">
          <p className="mb-5 text-xs font-bold tracking-[0.2em] text-accent">
            SARANA PENDUKUNG AL-AMIN 
          </p>

          <h1 className="max-w-3xl text-3xl font-bold leading-tight text-white md:text-4xl lg:text-5xl">
            From Nature to Digital Innovation 
          </h1>

          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-white/75 md:text-base">
            Menghubungkan potensi kawasan peternakan dengan inovasi
            teknologi digital masa kini 
          </p>

          <Link
            to="/peta-kawasan"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-bold text-primary transition duration-200 hover:-translate-y-0.5 hover:bg-[#D5B985]"
          >
            Jelajahi Peta Kawasan
            <span>↗</span>
          </Link>
        </div>
      </section>

      {/* FACILITIES SECTION */}
      <section className="mx-auto w-full max-w-[1440px] px-6 pb-20 lg:px-16">
        {/* SECTION HEADER */}
        <div className="mb-10 flex flex-col items-center justify-center gap-4 text-center">
  <div>
    <h2 className="text-3xl font-bold text-primary md:text-4xl">
      Jelajahi Fasilitas
    </h2>
  </div>
</div>

        {/* FACILITIES GRID */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {facilities.map((facility) => (
            <article
              key={facility.number}
              className="group overflow-hidden rounded-2xl border border-border bg-surface transition duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              {/* FACILITY IMAGE */}
              <div className="relative h-56 overflow-hidden bg-background">
                <img
                  src={facility.image}
                  alt={facility.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />

                {/* CATEGORY */}
                <div className="absolute left-4 top-4 rounded-full bg-accent px-4 py-2 text-xs font-bold text-primary">
                  {facility.category}
                </div>

              </div>

              {/* FACILITY CONTENT */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-primary">
                  {facility.name}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {facility.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}

export default Fasilitas;
