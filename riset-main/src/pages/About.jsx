
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const values = [
  {
    number: "01",
    title: "Eksplorasi",
    description:
      "Mendorong rasa ingin tahu melalui pengalaman menjelajahi kawasan dan mengenal berbagai potensi alam.",
  },
  {
    number: "02",
    title: "Edukasi",
    description:
      "Menghadirkan pengalaman belajar sains, teknologi, dan alam melalui kegiatan yang menarik dan interaktif.",
  },
  {
    number: "03",
    title: "Konservasi",
    description:
      "Menumbuhkan kesadaran akan pentingnya menjaga kelestarian alam dan lingkungan.",
  },
];

const missions = [
  "Mengembangkan ekosistem inovasi yang kolaboratif dan berkelanjutan.",
  "Mendukung riset dan teknologi untuk menjawab tantangan masa depan.",
  "Meningkatkan kualitas pendidikan dan kewirausahaan berbasis teknologi.",
  "Mendorong kemitraan strategis dengan berbagai pihak.",
];

function About() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      
{/* HERO */}
<section className="mx-auto w-full max-w-[1440px] px-6 pb-14 pt-0 lg:px-16">
  <div className="relative isolate overflow-hidden rounded-2xl bg-primary px-7 py-14 md:px-12 md:py-20 lg:px-16">

    {/* KONTEN HERO */}
    <div className="relative z-20 max-w-3xl">
      <p className="mb-5 text-xs font-bold tracking-[0.2em] text-accent sm:text-sm">
        MENGENAL AL-AMIN
      </p>

      <h1 className="text-4xl font-bold leading-tight text-white md:text-5xl lg:text-6xl">
        Mengenal Kawasan Pengembangan Al-Amin Science Techno Park
      </h1>

      <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/75 md:text-lg">
        Mengenal lebih dekat kawasan peternakan modern melalui
        visualisasi digital yang informatif dan interaktif.
      </p>
    </div>

    {/* DEKORASI GEOMETRIS */}
    <div className="pointer-events-none absolute inset-0 overflow-hidden">

      {/* BIDANG DIAGONAL */}
      <div className="absolute -right-20 -top-20 h-[550px] w-64 rotate-[35deg] border-x-2 border-accent/40 bg-white/[0.03] md:right-20 md:h-[700px] md:w-80" />

      {/* BIDANG BERLIAN */}
      <div className="absolute right-20 top-20 h-64 w-64 rotate-45 border-2 border-accent/40 bg-accent/[0.05] md:right-40 md:top-24 md:h-80 md:w-80" />

      {/* BERLIAN KEDUA */}
      <div className="absolute right-32 top-32 h-40 w-40 rotate-45 border border-white/20 md:right-56 md:top-36 md:h-56 md:w-56" />

      {/* POLA GARIS KISI */}
      <div
        className="absolute bottom-0 right-0 h-64 w-72 opacity-30 md:h-80 md:w-96"
        style={{
          backgroundImage:
            "linear-gradient(rgba(197,164,109,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(197,164,109,0.5) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
          maskImage: "linear-gradient(to top left, black, transparent 85%)",
        }}
      />

      {/* AKSEN CAHAYA */}
      <div className="absolute right-20 top-20 h-40 w-40 rounded-full bg-accent/15 blur-3xl md:right-52 md:top-28 md:h-56 md:w-56" />

      {/* GARIS DIAGONAL */}
      <div className="absolute bottom-16 right-16 h-[2px] w-64 rotate-[-35deg] bg-accent/50 md:right-32 md:w-96" />

      {/* AKSEN TITIK */}
      <div className="absolute right-16 top-16 h-3 w-3 rounded-full bg-accent shadow-[0_0_20px_rgba(197,164,109,0.8)] md:right-44 md:top-20" />

    </div>

    {/* OVERLAY */}
    <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-primary via-primary/95 to-primary/20" />

  </div>
</section>


      {/* TENTANG AL-AMIN */}
      <section className="mx-auto w-full max-w-[1440px] px-6 pt-4 pb-12 lg:px-16 lg:pt-6 lg:pb-16">
        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-2 lg:gap-16">
          <div>
            
            <h2 className="text-3xl font-bold leading-tight text-primary md:text-4xl">
              Mengenal Al-Amin Science Techno Park
            </h2>

            <p className="mt-6 text-base leading-8 text-muted">
              Al-Amin Science Techno Park merupakan kawasan yang dikembangkan sebagai wadah pengenalan,
               pengembangan, dan penerapan ilmu pengetahuan serta teknologi melalui berbagai potensi yang 
               dimilikinya, khususnya dalam bidang peternakan. Kawasan ini menghadirkan lingkungan yang memiliki 
               nilai edukasi dan potensi pengembangan, mulai dari area peternakan hingga berbagai fasilitas pendukung 
               yang menjadi bagian dari aktivitas kawasan.
            </p>

            <p className="mt-4 text-base leading-8 text-muted">
              Sebagai upaya memperkenalkan kawasan secara lebih luas, pemanfaatan teknologi digital menjadi salah satu pendekatan untuk menghadirkan pengalaman pengenalan yang lebih modern dan menarik. Melalui virtual tour berbasis Roblox, Al-Amin Science Techno Park divisualisasikan dalam bentuk lingkungan tiga dimensi yang memungkinkan pengunjung menjelajahi kawasan, mengenali tata letak area, serta melihat gambaran berbagai fasilitas peternakan secara virtual.
            </p>
          </div>

          {/* GAMBAR TENTANG AL-AMIN */}
          <div className="relative min-h-[300px] overflow-hidden rounded-2xl bg-surface md:min-h-[400px]">
            <img
              src="/public/images/about/about-STP.webp"
              alt="Kawasan AL AMIN Science Techno Park"
              className="absolute inset-0 h-full w-full object-cover"
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
            />
          </div>
        </div>
      </section>

      {/* VISI DAN MISI */}
      <section className="bg-[#F0F1EA] py-16 md:py-20">
        <div className="mx-auto w-full max-w-[1440px] px-6 lg:px-16">
          <div className="mb-10 max-w-2xl">
            
            <h2 className="text-3xl font-bold text-primary md:text-4xl">
              Visi dan Misi
            </h2>

            <p className="mt-4 text-base leading-7 text-muted">
              Gambaran arah pengembangan Al-Amin Science Techno Park dalam
              menghadirkan kawasan yang edukatif dan bermanfaat.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {/* VISI */}
            <div className="rounded-2xl bg-primary p-8 md:p-10">
              <span className="text-sm font-bold tracking-[0.2em] text-accent">
                VISI
              </span>

              <h3 className="mt-5 text-2xl font-bold leading-relaxed text-white md:text-3xl">
                Menjadi pusat inovasi dan pendidikan unggulan yang berdaya saing global dan berlandaskan bagi kemajuan bangsa.
              </h3>
            </div>

            {/* MISI */}
            <div className="rounded-2xl border border-border bg-surface p-8 md:p-10">
              <span className="text-sm font-bold tracking-[0.2em] text-accent">
                MISI
              </span>

              <div className="mt-6 space-y-5">
                {missions.map((mission, index) => (
                  <div key={index} className="flex gap-4">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-white">
                      {index + 1}
                    </span>

                    <p className="text-base leading-7 text-muted">{mission}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>



{/* NILAI KAMI */}
<section className="mx-auto w-full max-w-[1440px] px-6 py-16 lg:px-16 lg:py-20">
  {/* JUDUL SECTION */}
  <div className="mb-10 text-center">
    
    <h2 className="text-3xl font-bold text-primary md:text-4xl">
      Nilai-Nilai Kami
    </h2>
  </div>

  {/* GRID NILAI */}
  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-6">
    {/* CARD 1 - INOVATIF */}
    <div className="rounded-2xl border border-border bg-surface p-7 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-lg md:p-8 lg:col-span-2">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl bg-[#1D3557]/10 text-primary">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M9 18h6" />
          <path d="M10 22h4" />
          <path d="M15.1 14.5c.6-.5 1.1-1.1 1.5-1.8A6 6 0 1 0 7.4 13c.4.6.9 1.1 1.5 1.5.5.4.9 1 .9 1.5h4.4c0-.6.4-1.1.9-1.5Z" />
          <path d="M12 2v2" />
          <path d="m4.9 4.9 1.4 1.4" />
          <path d="M19.1 4.9 17.7 6.3" />
        </svg>
      </div>

      <h3 className="mt-6 text-xl font-bold text-primary md:text-2xl">
        Inovatif
      </h3>

      <p className="mt-3 text-base leading-7 text-muted">
        Mengembangkan ide dan pendekatan baru untuk menciptakan solusi yang
        kreatif serta memberikan manfaat bagi masyarakat.
      </p>
    </div>

    {/* CARD 2 - KOLABORATIF */}
    <div className="rounded-2xl border border-border bg-surface p-7 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-lg md:p-8 lg:col-span-2">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl bg-[#1D3557]/10 text-primary">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      </div>

      <h3 className="mt-6 text-xl font-bold text-primary md:text-2xl">
        Kolaboratif
      </h3>

      <p className="mt-3 text-base leading-7 text-muted">
        Membangun kerja sama dan sinergi dengan berbagai pihak untuk mencapai
        tujuan bersama.
      </p>
    </div>

    {/* CARD 3 - INTEGRITAS */}
    <div className="rounded-2xl border border-border bg-surface p-7 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-lg md:p-8 lg:col-span-2">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl bg-[#1D3557]/10 text-primary">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      </div>

      <h3 className="mt-6 text-xl font-bold text-primary md:text-2xl">
        Integritas
      </h3>

      <p className="mt-3 text-base leading-7 text-muted">
        Menjunjung tinggi kejujuran, tanggung jawab, dan konsistensi dalam
        setiap tindakan serta keputusan.
      </p>
    </div>

    {/* CARD 4 - BERKELANJUTAN */}
    <div className="rounded-2xl border border-border bg-surface p-7 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-lg md:p-8 lg:col-span-2 lg:col-start-2">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl bg-[#1D3557]/10 text-primary">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M11 20A7 7 0 0 1 4 13c0-5 5-9 16-9 0 11-4 16-9 16Z" />
          <path d="M8 16c2-2 5-4 9-6" />
        </svg>
      </div>

      <h3 className="mt-6 text-xl font-bold text-primary md:text-2xl">
        Berkelanjutan
      </h3>

      <p className="mt-3 text-base leading-7 text-muted">
        Mengutamakan pengembangan yang bertanggung jawab dengan memperhatikan
        kelestarian lingkungan dan kebutuhan generasi mendatang.
      </p>
    </div>

    {/* CARD 5 - UNGGUL */}
    <div className="rounded-2xl border border-border bg-surface p-7 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-lg md:p-8 lg:col-span-2 lg:col-start-4">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl bg-[#1D3557]/10 text-primary">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9L12 3Z" />
        </svg>
      </div>

      <h3 className="mt-6 text-xl font-bold text-primary md:text-2xl">
        Unggul
      </h3>

      <p className="mt-3 text-base leading-7 text-muted">
        Berkomitmen menghadirkan kualitas terbaik melalui peningkatan
        kompetensi, kinerja, dan pelayanan secara berkesinambungan.
      </p>
    </div>
  </div>
</section>


      <Footer />
    </main>
  );
}

export default About;
