import { Link, useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const news = [
  {
    id: "aktivitas-dan-kegiatan",
    category: "KEGIATAN",
    date: "Berita terbaru",
    title: "UNPAB Resmikan dan Lakukan Peletakan Batu Pertama Science Techno Park Al-Amin",
    description: "Berbagai aktivitas dan kegiatan menarik yang berlangsung di kawasan AL AMIN Science Techno Park.",
    content: `
Medan, 14 Februari 2026 — Universitas Pembangunan Panca Budi (UNPAB) menandai langkah strategis dalam penguatan ekosistem riset dan inovasi melalui peresmian penandatanganan prasasti pengembangan Science Techno Park Al-Amin yang berlokasi di kawasan Gelugur Rimbun, Sabtu (14/2).

Peresmian dilakukan langsung oleh Rektor UNPAB, Muhammad Isa Indrawan bersama beberapa Tokoh Masyarakat sebagai simbol dimulainya fase pengembangan kawasan terpadu berbasis teknologi dan keberlanjutan lingkungan.

Science Techno Park Al-Amin dirancang sebagai pusat pengembangan riset terapan, inovasi teknologi, kewirausahaan, serta kolaborasi antara akademisi, industri, dan masyarakat. Kawasan ini diharapkan menjadi laboratorium terbuka (living laboratory) bagi mahasiswa dalam mengimplementasikan ilmu secara praktis.

Dalam kesempatan tersebut, turut dilaksanakan serah terima pemakaian rumah susun (rusun) sebagai fasilitas pendukung, serta serah terima hibah lahan makam sebagai bagian dari penataan dan pengembangan kawasan terpadu kampus. Rektor UNPAB menyampaikan bahwa pengembangan Science Techno Park Al-Amin merupakan wujud komitmen institusi dalam menjawab tantangan transformasi digital dan pembangunan berkelanjutan.

“Kami ingin menghadirkan ruang inovasi yang tidak hanya mendukung pembelajaran, tetapi juga melahirkan solusi nyata bagi masyarakat,” ungkapnya.

Kegiatan juga dirangkaikan dengan mini tour kawasan Science Techno Park Al-Amin untuk memperkenalkan konsep pengembangan dan potensi kolaborasi lintas disiplin.

Melalui peresmian ini, UNPAB semakin memperkuat posisinya sebagai perguruan tinggi yang progresif dalam membangun integrasi antara pendidikan, riset, teknologi, dan keberlanjutan lingkungan.
    `,
    image: "/images/berita/berita-01.jpeg",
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

function DetailBerita() {
  const { id } = useParams();
  const berita = news.find((item) => item.id === id);

  if (!berita) {
    return (
      <main className="min-h-screen bg-background">
        <Navbar />

        <section className="mx-auto flex min-h-[65vh] max-w-5xl flex-col items-center justify-center px-6 text-center">
          <span className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-2xl text-primary">
            !
          </span>

          <h1 className="text-3xl font-bold text-primary">Berita Tidak Ditemukan</h1>

          <p className="mt-4 max-w-md leading-7 text-muted">
            Maaf, berita yang kamu cari tidak tersedia atau mungkin sudah dipindahkan.
          </p>

          <Link
            to="/berita-kontak"
            className="mt-8 inline-flex rounded-full bg-primary px-7 py-3 font-bold text-white transition hover:bg-primary/90"
          >
            Kembali ke Berita
          </Link>
        </section>

        <Footer />
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      {/* KONTEN ARTIKEL */}
      <section className="mx-auto w-full max-w-[1200px] px-5 pb-20 pt-8 md:px-8 lg:px-12 lg:pt-12">
        {/* BREADCRUMB */}
        <div className="mb-10 flex flex-wrap items-center gap-2 text-sm text-muted">
          <Link to="/" className="transition hover:text-primary">
            Beranda
          </Link>

          <span>/</span>

          <Link to="/berita-kontak" className="transition hover:text-primary">
            Berita
          </Link>

          <span>/</span>

          <span className="font-semibold text-primary">Detail Berita</span>
        </div>

        {/* HEADER ARTIKEL */}
        <header className="mx-auto mb-10 max-w-4xl text-center">
          <div className="mb-6 flex flex-wrap items-center justify-center gap-3">
            <span className="rounded-full bg-accent/20 px-4 py-2 text-xs font-bold tracking-widest text-primary">
              {berita.category}
            </span>

            <span className="text-sm text-muted">{berita.date}</span>
          </div>

          <h1 className="text-3xl font-bold leading-tight tracking-tight text-primary md:text-5xl lg:text-[52px]">
            {berita.title}
          </h1>

          <p className="mx-auto mt-6 max-w-3xl text-base leading-8 text-muted md:text-lg">{berita.description}</p>

          <div className="mx-auto mt-8 h-1 w-16 rounded-full bg-accent" />
        </header>

        {/* GAMBAR UTAMA - RASIO 1:1 */}
        <div className="mx-auto mb-12 aspect-square w-full max-w-3xl overflow-hidden rounded-2xl bg-border shadow-sm md:rounded-3xl">
          <img src={berita.image} alt={berita.title} className="h-full w-full object-cover" />
        </div>

        {/* ISI DAN SIDEBAR */}
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1fr)_260px] lg:gap-16">
          {/* ISI BERITA */}
          <article className="min-w-0">
            <div className="mb-7 border-b border-border pb-5">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">Artikel</p>

              <h2 className="mt-2 text-xl font-bold text-primary">Berita Resmi Al-Amin</h2>
            </div>

            <div className="whitespace-pre-line text-base leading-8 text-text md:text-lg md:leading-9">
              {berita.content.trim()}
            </div>
          </article>

          {/* SIDEBAR */}
          <aside className="h-fit rounded-2xl border border-border bg-surface p-6 lg:sticky lg:top-28">
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-lg font-bold text-white">
              A
            </div>

            <h3 className="text-lg font-bold text-primary">AL AMIN Science Techno Park</h3>

            <p className="mt-3 text-sm leading-7 text-muted">
              Media informasi dan pengenalan kawasan Science Techno Park Al-Amin.
            </p>

            <div className="my-6 h-px bg-border" />

            <p className="text-xs font-bold uppercase tracking-wider text-muted">Baca Artikel Lainnya</p>

            <Link
              to="/berita-kontak"
              className="mt-5 inline-flex items-center justify-center rounded-xl bg-background px-6 py-3 text-sm font-bold text-primary transition hover:bg-primary hover:text-white"
            >
              Baca Berita Lainnya
            </Link>
          </aside>
        </div>

        {/* NAVIGASI BAWAH */}
        <div className="mx-auto mt-16 max-w-5xl border-t border-border pt-8">
          <Link
            to="/berita-kontak"
            className="inline-flex items-center gap-3 font-bold text-primary transition hover:text-accent"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border text-xl leading-none transition hover:border-accent">
              ↩
            </span>
            Kembali ke Daftar Berita
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}

export default DetailBerita;
