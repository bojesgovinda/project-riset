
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
    description:
      "Berbagai aktivitas dan kegiatan menarik yang berlangsung di kawasan AL AMIN Science Techno Park.",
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
    description:
      "Mengenal ilmu pengetahuan, pertanian, peternakan, dan lingkungan.",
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
    description:
      "Informasi mengenai fasilitas dan potensi yang tersedia di kawasan.",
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
    <main className="min-h-screen bg-background">
      <Navbar />

      {/* HERO BERITA */}
      <section className="mx-auto w-full max-w-[1440px] px-6 pb-16 pt-0 lg:px-16">
        <div className="relative overflow-hidden rounded-2xl bg-primary px-7 py-14 md:px-12 md:py-20">
          <div className="relative z-10 max-w-3xl">
            <p className="mb-4 text-xs font-bold tracking-[0.2em] text-accent">
              BERITA & INFORMASI AL-AMIN
            </p>

            <h1 className="text-3xl font-bold leading-tight text-white md:text-5xl">
              Stay Connected with Our Latest Updets 
            </h1>

            <p className="mt-5 max-w-2xl text-sm leading-7 text-white/75 md:text-base">
              Dapatkan informasi terbaru mengenai kegiatan dan perkembangan Science
              Techno Park Al-Amin. Temukan berbagai berita, dokumentasi, serta aktivitas
              seputar kawasan peternakan. Hubungi kami untuk mendapatkan informasi lebih lanjut
            </p>
          </div>

          {/* DEKORASI */}
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full border-[35px] border-white/10" />
          <div className="absolute -bottom-32 right-32 h-64 w-64 rounded-full bg-white/5" />
        </div>
      </section>

      {/* DAFTAR BERITA */}
      <section className="mx-auto w-full max-w-[1440px] px-6 py-16 lg:px-16 lg:py-20">
        <div className="mb-10">
          <p className="mb-3 text-xs font-bold tracking-widest text-accent">
            INFORMASI TERBARU
          </p>

          <h2 className="text-3xl font-bold text-primary md:text-4xl">
            Berita dan Kegiatan
          </h2>

          <p className="mt-3 max-w-2xl text-sm leading-7 text-muted md:text-base">
            Ikuti informasi terbaru mengenai kegiatan dan berbagai
            perkembangan di AL AMIN Science Techno Park.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {news.map((item) => (
            <article
              key={item.id}
              className="group overflow-hidden rounded-2xl border border-border bg-surface transition duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              {/* GAMBAR BERITA */}
              <div className="overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="h-56 w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </div>

              {/* KONTEN BERITA */}
              <div className="p-6">
                <div className="mb-4 flex items-center justify-between gap-3">
                  <span className="rounded-full bg-background px-3 py-1 text-xs font-bold text-primary">
                    {item.category}
                  </span>

                  <span className="text-xs text-muted">
                    {item.date}
                  </span>
                </div>

                <h3 className="text-xl font-bold leading-snug text-primary">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-muted">
                  {item.description}
                </p>

                <div className="mt-6 flex justify-center">
                  <Link
                    to={`/berita/${item.id}`}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-bold text-white transition duration-300 hover:-translate-y-0.5 hover:bg-primary/90"
                  >
                    Baca Selengkapnya
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* KONTAK DAN LOKASI */}
      <section
        id="kontak"
        className="mx-auto w-full max-w-[1440px] px-6 pb-20 lg:px-16"
      >
        <div className="mb-10">
          <p className="mb-3 text-xs font-bold tracking-widest text-accent">
            HUBUNGI KAMI
          </p>

          <h2 className="text-3xl font-bold text-primary md:text-4xl">
            Hubungi dan Temukan Kami
          </h2>

          <p className="mt-3 text-sm leading-7 text-muted">
            Sampaikan pertanyaan atau kunjungi lokasi AL AMIN Science
            Techno Park.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">

          {/* FORM PESAN */}
          <div className="rounded-2xl border border-border bg-surface p-6 md:p-8">
            <h3 className="text-2xl font-bold text-primary">
              Kirim Pesan
            </h3>

            <p className="mb-6 mt-2 text-sm text-muted">
              Isi formulir berikut untuk menghubungi kami.
            </p>

            <form onSubmit={handleSubmit} className="space-y-5">

              {/* NAMA */}
              <div>
                <label
                  htmlFor="nama"
                  className="mb-2 block text-sm font-bold text-primary"
                >
                  Nama Lengkap
                </label>

                <input
                  id="nama"
                  type="text"
                  name="nama"
                  value={form.nama}
                  onChange={handleChange}
                  required
                  placeholder="Masukkan nama lengkap"
                  className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-text outline-none transition placeholder:text-muted/70 focus:border-primary focus:ring-2 focus:ring-primary/10"
                />
              </div>

              {/* EMAIL */}
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-bold text-primary"
                >
                  Email
                </label>

                <input
                  id="email"
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  placeholder="Masukkan alamat email"
                  className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-text outline-none transition placeholder:text-muted/70 focus:border-primary focus:ring-2 focus:ring-primary/10"
                />
              </div>

              {/* SUBJEK */}
              <div>
                <label
                  htmlFor="subjek"
                  className="mb-2 block text-sm font-bold text-primary"
                >
                  Subjek
                </label>

                <input
                  id="subjek"
                  type="text"
                  name="subjek"
                  value={form.subjek}
                  onChange={handleChange}
                  required
                  placeholder="Masukkan subjek pesan"
                  className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-text outline-none transition placeholder:text-muted/70 focus:border-primary focus:ring-2 focus:ring-primary/10"
                />
              </div>

              {/* PESAN */}
              <div>
                <label
                  htmlFor="pesan"
                  className="mb-2 block text-sm font-bold text-primary"
                >
                  Pesan
                </label>

                <textarea
                  id="pesan"
                  name="pesan"
                  value={form.pesan}
                  onChange={handleChange}
                  required
                  rows="4"
                  placeholder="Tuliskan pesan kamu..."
                  className="w-full resize-none rounded-xl border border-border bg-background px-4 py-3 text-sm text-text outline-none transition placeholder:text-muted/70 focus:border-primary focus:ring-2 focus:ring-primary/10"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-full bg-primary px-6 py-3 text-sm font-bold text-white transition hover:bg-primary/90"
              >
                Kirim Pesan
              </button>
            </form>
          </div>

          {/* GOOGLE MAPS */}
          <div className="flex flex-col rounded-2xl bg-primary p-6 md:p-8">
            <h3 className="text-center text-2xl font-bold text-white">
              Lokasi Kami
            </h3>

            <p className="mb-6 mt-2 text-center text-sm leading-7 text-white/75">
              Temukan lokasi AL AMIN Science Techno Park melalui
              peta berikut.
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
                title="Lokasi AL AMIN Science Techno Park"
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
