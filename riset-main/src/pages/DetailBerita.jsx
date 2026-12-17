import { Link, useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const news = [
  {
    id: "detail-berita-1",
    category: "KEGIATAN",
    date: "Berita terbaru",
    title: "UNPAB Resmikan dan Lakukan Peletakan Batu Pertama Science Techno Park Al-Amin",
    description: "Berbagai aktivitas dan kegiatan menarik yang berlangsung di kawasan Al-Amin Science Techno Park.",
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
    id: "detail-berita-2",
    category: "EDUKASI",
    date: "Informasi edukasi",
    title:
      "Bupati Deli Serdang Tinjau Al-Amin Science Techno Park UNPAB | Dorong Kolaborasi Pengembangan Kawasan Hijau",
    description: "Mengenal ilmu pengetahuan, pertanian, peternakan, dan lingkungan.",
    content: `
Deli Serdang, 24 April 2026 — Bupati Deli Serdang melakukan kunjungan ke Kawasan Al-Amin Science Techno Park (STP) Universitas Pembangunan Panca Budi (UNPAB) yang berlokasi di Desa Sampe Cita, Glugur Rimbun, Kecamatan Kutalimbaru, Jumat (24/4). Kunjungan ini merupakan bagian dari program “Bupati Bekerja Bertemu Rakyat” atau “Berjemur”, yang menjadi agenda rutin pemerintah daerah untuk meninjau langsung kondisi wilayah sekaligus menyerap aspirasi masyarakat di tingkat kecamatan.

Kehadiran Bupati di kawasan tersebut menjadi tindak lanjut dari koordinasi sebelumnya antara Camat Kutalimbaru, Antonius Ginting, dengan Rektor Bidang Aset dan Sistem Informasi UNPAB, Assoc. Prof. Dr. Cut Nuraini, S.T., M.T. Pertemuan awal tersebut membahas peluang kerja sama dalam pengembangan taman kecamatan serta budidaya tanaman hortikultura dengan memanfaatkan potensi lahan di kawasan Al-Amin Science Techno Park.

Dalam diskusi yang berlangsung di lokasi, Pemerintah Kabupaten Deli Serdang menyampaikan ketertarikan untuk menjalin kemitraan strategis bersama UNPAB. Kerja sama ini difokuskan pada pengadaan taman kecamatan serta pengembangan kawasan hortikultura yang diharapkan mampu meningkatkan kualitas lingkungan sekaligus memberikan nilai ekonomi bagi masyarakat.

Pihak UNPAB menyambut positif rencana tersebut dan menyatakan kesiapan untuk berperan sebagai penyedia lahan. Sementara itu, Pemerintah Kabupaten Deli Serdang direncanakan akan mengambil peran dalam pembangunan dan pengembangan fasilitas kawasan.

Kegiatan ini juga menjadi momentum penting dalam memperkuat sinergi antara pemerintah daerah dan perguruan tinggi. Kolaborasi ini diharapkan dapat mendorong pemanfaatan lahan produktif, pengembangan ruang terbuka hijau, edukasi lingkungan, serta optimalisasi fungsi Science Techno Park sebagai pusat riset, inovasi, pembelajaran, dan pemberdayaan masyarakat.

Turut hadir dalam kegiatan tersebut Kepala Pusat Riset, Inovasi, dan Kerja Sama UNPAB, Dr. Hasrul Azwar Hasibuan, S.E., M.M. Ke depan, rencana kerja sama ini akan ditindaklanjuti melalui penyusunan Perjanjian Kerja Sama (PKS) antara UNPAB dan Pemerintah Kabupaten Deli Serdang.

Melalui kolaborasi ini, Universitas Pembangunan Panca Budi kembali menegaskan komitmennya dalam mendukung pembangunan daerah yang berkelanjutan, sekaligus mengembangkan Science Techno Park Al-Amin sebagai pusat inovasi yang memberikan dampak nyata bagi masyarakat luas.
    `,
    image: "/images/berita/berita-02.jpeg",
  },
  {
    id: "detail-berita-3",
    category: "INFORMASI",
    date: "Berita Terbaru",
    title: "Kutalimbaru Disiapkan Menjadi Pusat Inovasi Teknologi di Deli Serdang",
    description: "Informasi mengenai fasilitas dan potensi yang tersedia di kawasan.",
    content: `
Pemerintah Kabupaten Deli Serdang memperkuat kolaborasi di bidang pendidikan, penelitian, dan pengabdian kepada masyarakat melalui penandatanganan nota kesepahaman dengan Universitas Pembangunan Panca Budi (UNPAB). Kerja sama tersebut dilakukan dalam rangkaian penutupan PKKMB UNPAB Tahun 2025 di Jalan Berdikari, Dusun III Buluh Nipes, Desa Sampe Cita, Kecamatan Kutalimbaru, Sabtu (14/2/2026).

MoU ditandatangani oleh Bupati Deli Serdang, dr H Asri Ludin Tambunan, yang diwakili Staf Ahli Bidang Kemasyarakatan dan SDM, dr Hanip Fahri, dengan jajaran pimpinan UNPAB. Pemerintah daerah menilai UNPAB sebagai mitra strategis untuk memperkuat pembangunan, terutama dalam peningkatan kualitas pendidikan dan pengembangan sumber daya manusia.

Dalam sambutannya, Staf Ahli menegaskan bahwa Pemkab Deli Serdang memiliki visi untuk mewujudkan kabupaten yang sehat secara fisik, mental, pelayanan publik, ekonomi, dan lingkungan. Ia mengatakan pembangunan pendidikan menjadi prioritas penting, selain perbaikan infrastruktur di berbagai kecamatan.

“Kami sangat mengharapkan dukungan seluruh stakeholder. Pendidikan menjadi fokus utama. Sarana dan prasarana sekolah terus dibenahi agar anak-anak terbiasa hidup bersih dan sehat,” ujarnya.

Ia juga menekankan perlunya menciptakan generasi muda yang lebih kuat, cerdas, dan mampu menghadapi tantangan masa depan. Karena itu, kerja sama dengan UNPAB diharapkan memperkokoh sinergi dalam pengembangan inovasi teknologi dan peningkatan kesejahteraan masyarakat.

Rangkaian acara dilanjutkan dengan peletakan batu pertama pembangunan Al Amin Science Techno Park UNPAB. Rektor Bidang Aset dan Sistem Informasi UNPAB, Assoc Prof Dr Cut Nuraini, mengatakan kawasan tersebut dirancang sebagai pusat penelitian dan pengembangan yang terintegrasi, terutama di sektor pertanian dan peternakan.

“Science Techno Park ini akan menjadi pusat inovasi teknologi. Sudah dibangun guest house untuk mahasiswa melakukan penelitian. Selanjutnya akan dibangun kandang untuk riset peternakan, area penelitian pertanian, dan penanaman pohon sebagai batas kawasan sesuai master plan,” jelasnya.

Pembangunan Science Techno Park di Kutalimbaru diharapkan menjadi motor penggerak riset terapan, inovasi lokal, dan hilirisasi produk berbasis teknologi. Pemkab Deli Serdang menilai keberadaan pusat riset tersebut dapat mendorong pertumbuhan ekonomi, membuka lapangan kerja, dan memperkuat ekosistem pendidikan di wilayah tersebut.

Acara tersebut turut dihadiri Ketua Dewan Yayasan, Prof Dr H Kadirun Yahya, bersama Hj Sri Hayati; Rektor UNPAB, Dr H Muhammad Isa Indrawan, serta civitas akademika UNPAB. (Redaksi)
    `,
    image: "/images/berita/berita-03.jpeg",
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

            <div className="whitespace-pre-line text-justify text-base leading-8 text-text md:text-lg md:leading-9">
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
