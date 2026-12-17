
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
      "Bangunan hunian bertingkat yang berfungsi sebagai tempat tinggal bagi penghuni dan dilengkapi fasilitas penunjang seperti ruang hunian, akses air bersih, listrik, serta sarana sanitasi untuk mendukung kenyamanan aktivitas sehari-hari.",
  },
  {
    number: "2",
    name: "Laboratorium",
    category: "LABORATORIUM",
    image: "/images/kawasan/zona-02.jpg",
    description:
      "Bangunan yang digunakan sebagai tempat pelaksanaan kegiatan penelitian, pengujian, dan praktikum dengan didukung peralatan serta fasilitas khusus untuk menunjang kegiatan pembelajaran dan pengembangan ilmu pengetahuan.",
  },
  {
    number: "3",
    name: "Perpustakaan",
    category: "PERPUSTAKAAN",
    image: "/images/kawasan/zona-03.jpg",
    description:
      "Bangunan yang menyediakan berbagai koleksi buku, referensi, dan sumber informasi sebagai sarana membaca, belajar, serta menambah wawasan bagi pengunjung dan pengguna kawasan.",
  },
  {
    number: "4",
    name: "Perkebunan",
    category: "PERKEBUNAN",
    image: "/images/kawasan/zona-04.jpg",
    description:
      "Area yang dimanfaatkan untuk kegiatan penanaman dan pemeliharaan berbagai jenis tanaman, seperti buah-buahan dan tanaman produktif lainnya, sebagai sarana produksi, penghijauan, serta pembelajaran mengenai budidaya tanaman.",
  },
  {
    number: "5",
    name: "Peternakan",
    category: "PETERNAKAN",
    image: "/images/kawasan/zona-05.jpg",
    description:
      "Area yang digunakan untuk kegiatan pemeliharaan dan perawatan berbagai jenis hewan ternak, seperti sapi, ayam, dan kambing, dengan fasilitas pendukung berupa kandang serta tempat pakan untuk menunjang kesehatan dan kebutuhan ternak sehari-hari.",
  },
  {
    number: "6",
    name: "Camping Ground",
    category: "CAMPING",
    image: "/images/kawasan/zona-06.jpg",
    description:
      "Area terbuka yang disediakan sebagai tempat kegiatan berkemah dan rekreasi alam, dengan lingkungan yang mendukung aktivitas luar ruangan serta memberikan pengalaman bagi pengunjung untuk menikmati suasana alam secara langsung.",
  },
  {
    number: "7",
    name: "Learning Hub",
    category: "Tempat Belajar",
    image: "/images/kawasan/zona-07.jpg",
    description:
      "Bangunan yang berfungsi sebagai pusat kegiatan pembelajaran, pelatihan, dan diskusi dengan fasilitas pendukung yang dirancang untuk menunjang pertukaran pengetahuan, pengembangan keterampilan, serta kegiatan edukasi bagi pengunjung.",
  },
  {
    number: "8",
    name: "Comunity Hub",
    category: "Komunitas",
    image: "/images/kawasan/zona-08.jpg",
    description:
      "Bangunan yang berfungsi sebagai pusat kegiatan dan interaksi masyarakat, dilengkapi ruang serta fasilitas pendukung untuk berbagai aktivitas bersama, seperti pertemuan, diskusi, pelatihan, dan kegiatan komunitas.",
  },
  {
    number: "9",
    name: "Public Service Area",
    category: "LINGKUNGAN",
    image: "/images/kawasan/zona-09.jpg",
    description:
      "Area yang menyediakan berbagai fasilitas pelayanan umum untuk memenuhi kebutuhan pengunjung dan pengguna kawasan, seperti toilet, tempat istirahat, pusat informasi, serta fasilitas pendukung lainnya guna menunjang kenyamanan dan kelancaran aktivitas di lingkungan kawasan.",
  },
];

function Fasilitas() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      
{/* HERO SECTION */}
<section className="mx-auto w-full max-w-[1440px] px-6 pb-16 pt-0 lg:px-16">
  <div className="relative isolate overflow-hidden rounded-2xl bg-primary px-8 py-14 md:px-12 md:py-16 lg:px-16 lg:py-20">

    {/* KONTEN HERO */}
    <div className="relative z-10 max-w-3xl">
      <p className="mb-5 text-xs font-bold tracking-[0.2em] text-accent">
        SARANA PENDUKUNG AL-AMIN
      </p>

      <h1 className="max-w-2xl text-4xl font-bold leading-tight text-white md:text-5xl lg:text-6xl">
        Fasilitas untuk Edukasi dan Inovasi
      </h1>

      <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/75 md:text-lg">
        Menghubungkan potensi kawasan peternakan dengan inovasi teknologi digital masa kini.
      </p>
    </div>

    {/* DEKORASI GEOMETRIS */}
    <div className="pointer-events-none absolute inset-0 overflow-hidden">

      {/* LINGKARAN BESAR */}
      <div className="absolute -right-28 -top-40 h-[500px] w-[500px] rounded-full border border-accent/30 md:-right-20 md:h-[600px] md:w-[600px]" />

      {/* LINGKARAN KEDUA */}
      <div className="absolute -right-12 -top-24 h-[380px] w-[380px] rounded-full border border-white/10 md:right-0 md:h-[460px] md:w-[460px]" />

      {/* LINGKARAN KETIGA */}
      <div className="absolute right-8 top-12 h-64 w-64 rounded-full border border-accent/20 md:right-20 md:top-16 md:h-80 md:w-80" />

      {/* EFEK CAHAYA */}
      <div className="absolute right-20 top-20 h-40 w-40 rounded-full bg-accent/10 blur-3xl md:right-40 md:top-24 md:h-56 md:w-56" />

      {/* KOTAK GEOMETRIS */}
      <div className="absolute -bottom-16 right-32 h-36 w-36 rotate-45 border border-white/10 md:right-60 md:h-48 md:w-48" />

      {/* TITIK DEKORATIF */}
      <div className="absolute right-16 top-16 h-3 w-3 rounded-full bg-accent/80 md:right-44 md:top-20" />

      <div className="absolute bottom-20 right-20 h-2 w-2 rounded-full bg-white/50 md:right-40" />

      {/* GARIS AKSEN */}
      <div className="absolute bottom-16 right-8 h-px w-32 bg-accent/40 md:right-20 md:w-52" />

    </div>

    {/* OVERLAY GRADASI */}
    <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-primary via-primary/95 to-transparent" />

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
