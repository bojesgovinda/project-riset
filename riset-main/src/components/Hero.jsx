import heroImage from "../assets/Hero-Beranda.jpeg";
import { VIRTUAL_TOUR_URL } from "../constants/links";

function Hero() {
  return (
    <section
      id="beranda"
      className="relative isolate w-full overflow-hidden"
    >
      {/* GAMBAR BACKGROUND */}
      <img
        src={heroImage}
        alt="Kawasan AL AMIN Science Techno Park"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />

      {/* OVERLAY NAVY */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#142C45]/95 via-[#1D3557]/75 to-[#1D3557]/35" />

      {/* PENYEIMBANG WARNA FOTO */}
      <div className="absolute inset-0 bg-[#82949A]/10" />

      {/* DEKORASI GEOMETRIS */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* LINGKARAN BESAR */}
        <div className="absolute -right-40 -top-48 h-[600px] w-[600px] rounded-full border border-[#C5A46D]/30 md:-right-24 md:-top-64 md:h-[800px] md:w-[800px]" />

        {/* LINGKARAN KEDUA */}
        <div className="absolute -right-20 -top-28 h-[450px] w-[450px] rounded-full border border-white/15 md:right-0 md:-top-40 md:h-[600px] md:w-[600px]" />

        {/* CAHAYA EMAS */}
        <div className="absolute right-20 top-20 h-64 w-64 rounded-full bg-[#C5A46D]/10 blur-3xl md:right-40 md:top-24 md:h-80 md:w-80" />

        {/* AKSEN GARIS */}
        <div className="absolute right-20 top-1/2 h-px w-48 rotate-[-35deg] bg-[#C5A46D]/40 md:right-40 md:w-72" />

        {/* TITIK AKSEN */}
        <div className="absolute right-24 top-28 h-3 w-3 rounded-full bg-[#C5A46D] shadow-[0_0_20px_rgba(197,164,109,0.8)] md:right-48 md:top-36 md:h-4 md:w-4" />
      </div>

      {/* KONTEN HERO */}
      <div className="relative z-20 flex min-h-[480px] items-center sm:min-h-[540px] lg:min-h-[600px]">
        <div className="mx-auto w-full max-w-[1440px] px-6 py-16 sm:px-10 lg:px-16">
          <div className="max-w-[1100px]">
            {/* LABEL */}
            <p className="mb-6 text-sm font-bold uppercase tracking-[0.2em] text-[#C5A46D] sm:text-base">
              AL-AMIN SCIENCE TECHNO PARK
            </p>

            {/* JUDUL */}
            <h1 className="max-w-[1100px] text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl md:text-5xl lg:text-6xl">
              Mengenal Potensi Inovasi
              <br className="hidden sm:block" />
              dan Peternakan Masa Depan
            </h1>

            {/* DESKRIPSI */}
            <p className="mt-6 max-w-[600px] text-base leading-relaxed text-white/85 sm:text-lg">
              Kenali potensi Science Techno Park Al-Amin sebagai kawasan
              pengembangan ilmu pengetahuan dan teknologi, khususnya di bidang
              peternakan, melalui informasi digital dan pengalaman virtual
              berbasis Roblox.
            </p>

            {/* TOMBOL VIRTUAL TOUR */}
            <div className="mt-9">
              <a
  href={VIRTUAL_TOUR_URL}
  target="_blank"
  rel="noopener noreferrer"
  className="group inline-flex items-center gap-4 rounded-xl bg-[#C5A46D] py-3 pl-3 pr-7 text-[#1D3557] shadow-lg shadow-black/10 transition-all duration-300 hover:-translate-y-1 hover:bg-[#D6B982] hover:shadow-xl"
>
                {/* ICON PLAY */}
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#1D3557] text-white transition-transform duration-300 group-hover:scale-110">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </span>

                {/* TEKS TOMBOL */}
                <span className="flex flex-col">
                  <span className="text-base font-bold sm:text-lg">
                    Mulai Virtual Tour
                  </span>
                  <span className="text-xs font-medium text-[#1D3557]/70">
                    Jelajahi kawasan Al-Amin
                  </span>
                </span>

                {/* ARROW */}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="ml-2 transition-transform duration-300 group-hover:translate-x-1"
                >
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </a>
            </div>

            {/* INFORMASI PENDUKUNG */}
            <div className="mt-10 flex items-center gap-3 border-t border-white/20 pt-6">
              <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#C5A46D]" />

              <p className="text-base text-white/80 sm:text-lg">
                Digitalisasi, eksplorasi kawasan, dan teknologi peternakan
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
