import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const news = [
  {
    id: "aktivitas-dan-kegiatan",
    category: "KEGIATAN",
    date: "Berita terbaru",
    title: "Aktivitas dan Kegiatan AL AMIN Science Techno Park",
    description: "Berbagai aktivitas dan kegiatan menarik yang berlangsung di kawasan AL AMIN Science Techno Park.",
    content: `
AL AMIN Science Techno Park merupakan kawasan yang dikembangkan sebagai tempat edukasi, penelitian, dan pengembangan teknologi.

Melalui berbagai kegiatan, pengunjung dapat mengenal lebih dekat potensi kawasan serta berbagai aktivitas yang tersedia.
    `,
    image: "/images/berita/berita-01.jpg",
  },
  {
    id: "belajar-dan-mengenal-lingkungan",
    category: "EDUKASI",
    date: "Informasi edukasi",
    title: "Belajar dan Mengenal Lingkungan Sekitar",
    description: "Mengenal ilmu pengetahuan, pertanian, peternakan, dan lingkungan.",
    content: `
Kawasan ini menjadi salah satu tempat untuk belajar mengenai lingkungan, pertanian, peternakan, dan ilmu pengetahuan.

Pengunjung dapat memperoleh pengalaman edukasi melalui pengenalan berbagai fasilitas dan aktivitas yang tersedia.
    `,
    image: "/images/berita/berita-02.jpg",
  },
  {
    id: "mengenal-fasilitas-kawasan",
    category: "INFORMASI",
    date: "Informasi kawasan",
    title: "Mengenal Lebih Dekat Fasilitas Kawasan",
    description: "Informasi mengenai fasilitas dan potensi yang tersedia di kawasan.",
    content: `
AL AMIN Science Techno Park memiliki berbagai fasilitas yang mendukung kegiatan edukasi, rekreasi, pertanian, peternakan, dan pengembangan kawasan.

Setiap zona memiliki fungsi dan daya tarik tersendiri yang dapat dijelajahi oleh pengunjung.
    `,
    image: "/images/berita/berita-03.jpg",
  },
];

function BeritaKontak() {
  const [form, setForm] = useState({
    nama: "",
    email: "",
    subjek: "",
    pesan: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const message = `
Halo AL AMIN Science Techno Park,

Nama: ${form.nama}
Email: ${form.email}
Subjek: ${form.subjek}

Pesan:
${form.pesan}
    `;

    const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(message)}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <main className="min-h-screen bg-[#F3F5EC]">
      <Navbar />

      {/* HERO BERITA */}
      <section className="mx-auto w-full max-w-[1440px] px-6 pt-3 lg:px-16 lg:pt-5">
        <div className="relative overflow-hidden rounded-2xl bg-[#103F32] px-7 py-14 md:px-12 md:py-20">
          <div className="relative z-10 max-w-3xl">
            <p className="mb-4 text-sm font-bold tracking-[0.2em] text-[#D2F65C]">BERITA & INFORMASI</p>

            <h1 className="text-3xl font-bold leading-tight text-[#F3F5EC] md:text-5xl">
              Berita, informasi, dan cerita dari kawasan kami.
            </h1>

            <p className="mt-5 max-w-2xl text-sm leading-7 text-[#D5E2D8] md:text-base">
              Temukan berbagai informasi, kegiatan, dan perkembangan AL AMIN Science Techno Park.
            </p>
          </div>

          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full border-[35px] border-[#24483B] opacity-50" />
          <div className="absolute -bottom-32 right-32 h-64 w-64 rounded-full bg-[#24483B] opacity-40" />
        </div>
      </section>

      {/* DAFTAR BERITA */}
      <section className="mx-auto w-full max-w-[1440px] px-6 py-16 lg:px-16 lg:py-20">
        <div className="mb-10">
          <p className="mb-3 text-sm font-bold tracking-widest text-[#8BAF37]">INFORMASI TERBARU</p>

          <h2 className="text-3xl font-bold text-[#103F32] md:text-4xl">Berita dan Kegiatan</h2>

          <p className="mt-3 max-w-2xl text-sm leading-7 text-[#536C60] md:text-base">
            Ikuti informasi terbaru mengenai kegiatan dan berbagai perkembangan di AL AMIN Science Techno Park.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {news.map((item) => (
            <article
              key={item.id}
              className="group overflow-hidden rounded-2xl border border-[#E1E7D9] bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-56 w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </div>

              <div className="p-6">
                <div className="mb-4 flex items-center justify-between gap-3">
                  <span className="rounded-full bg-[#EDF4D9] px-3 py-1 text-xs font-bold text-[#536C60]">
                    {item.category}
                  </span>

                  <span className="text-xs text-[#849187]">{item.date}</span>
                </div>

                <h3 className="text-xl font-bold leading-snug text-[#103F32]">{item.title}</h3>

                <p className="mt-3 text-sm leading-7 text-[#536C60]">{item.description}</p>

                <div className="mt-6 flex justify-center">
                  <Link
                    to={`/berita/${item.id}`}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#103F32] px-6 py-3 text-sm font-bold text-white transition duration-300 hover:bg-[#24483B] hover:shadow-lg"
                  >
                    Baca Selengkapnya
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* KONTAK */}

      
{/* KONTAK DAN LOKASI */}
<section
  id="kontak"
  className="mx-auto w-full max-w-[1440px] px-6 pb-20 lg:px-16"
>
  <div className="mb-10">
    <p className="mb-3 text-sm font-bold tracking-widest text-[#8BAF37]">
      HUBUNGI KAMI
    </p>

    <h2 className="text-3xl font-bold text-[#103F32] md:text-4xl">
      Hubungi dan Temukan Kami
    </h2>

    <p className="mt-3 text-sm leading-7 text-[#536C60]">
      Sampaikan pertanyaan atau kunjungi lokasi AL AMIN Science Techno Park.
    </p>
  </div>

  <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">

    {/* KOLOM KIRI - FORM PESAN */}
    <div className="rounded-2xl bg-white border border-[#E1E7D9] p-6 md:p-8">
      <h3 className="text-2xl font-bold text-[#103F32]">
        Kirim Pesan
      </h3>

      <p className="mt-2 mb-6 text-sm text-[#536C60]">
        Isi formulir berikut untuk menghubungi kami.
      </p>

      <form onSubmit={handleSubmit} className="space-y-5">

        <div>
          <label className="mb-2 block text-sm font-bold text-[#24483B]">
            Nama Lengkap
          </label>
          <input
            type="text"
            name="nama"
            value={form.nama}
            onChange={handleChange}
            required
            placeholder="Masukkan nama lengkap"
            className="w-full rounded-xl border border-[#DCE4D6] bg-[#F9FAF6] px-4 py-3 text-sm outline-none transition focus:border-[#536C60]"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-bold text-[#24483B]">
            Email
          </label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            required
            placeholder="Masukkan alamat email"
            className="w-full rounded-xl border border-[#DCE4D6] bg-[#F9FAF6] px-4 py-3 text-sm outline-none transition focus:border-[#536C60]"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-bold text-[#24483B]">
            Subjek
          </label>
          <input
            type="text"
            name="subjek"
            value={form.subjek}
            onChange={handleChange}
            required
            placeholder="Masukkan subjek pesan"
            className="w-full rounded-xl border border-[#DCE4D6] bg-[#F9FAF6] px-4 py-3 text-sm outline-none transition focus:border-[#536C60]"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-bold text-[#24483B]">
            Pesan
          </label>
          <textarea
            name="pesan"
            value={form.pesan}
            onChange={handleChange}
            required
            rows="4"
            placeholder="Tuliskan pesan kamu..."
            className="w-full resize-none rounded-xl border border-[#DCE4D6] bg-[#F9FAF6] px-4 py-3 text-sm outline-none transition focus:border-[#536C60]"
          />
        </div>

        <button
          type="submit"
          className="w-full rounded-full bg-[#103F32] px-6 py-3 font-bold text-white transition hover:bg-[#24483B]"
        >
          Kirim Pesan →
        </button>

      </form>
    </div>

    {/* KOLOM KANAN - GOOGLE MAPS */}
    <div className="flex flex-col rounded-2xl bg-[#103F32] p-6 md:p-8">

      <h3 className="text-2xl text-center font-bold text-[#F3F5EC]">
        Lokasi Kami
      </h3>

      <p className="mt-2 mb-6 text-center text-sm leading-7 text-[#D5E2D8]">
        Temukan lokasi AL AMIN Science Techno Park melalui peta berikut.
      </p>

      <div className="min-h-[400px] flex-1 overflow-hidden rounded-xl bg-white">
        <iframe
          src="https://maps.google.com/maps?q=CGVC%2B7XC%20GUEST%20HOUSE%20MAHASISWA%20PANCABUDI,%20Kec.%20Kutalimbaru,%20Kabupaten%20Deli%20Serdang,%20Sumatera%20Utara%2020354&t=&z=15&ie=UTF8&iwloc=&output=embed"
          width="100%"
          height="100%"
          style={{ border: 0, minHeight: "400px" }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Lokasi Guest House Mahasiswa Pancabudi"
        />
      </div>
    </div>
  </div>
</section>


      <Footer />
    </main>
  );
}

export default BeritaKontak;
