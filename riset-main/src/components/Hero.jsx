
import heroImage from "../assets/Hero-Beranda.webp";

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

      {/* OVERLAY */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#103F32]/90 via-[#103F32]/65 to-[#103F32]/20" />

      {/* DEKORASI */}
      <div className="pointer-events-none absolute -right-20 -top-32 h-[400px] w-[400px] rounded-full border border-white/15" />

      {/* GRADIENT TRANSISI KE FOOTER */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-36 bg-gradient-to-b from-transparent via-[#1D3557]/60 to-[#1D3557]" />

      {/* KONTEN HERO */}
      <div className="relative z-20 flex min-h-[480px] items-center sm:min-h-[540px] lg:min-h-[600px]">
        <div className="mx-auto w-full max-w-[1440px] px-6 py-16 sm:px-10 lg:px-16">
          <div className="max-w-[760px]">

            {/* LABEL */}
            <p className="mb-6 text-sm font-bold uppercase tracking-[0.2em] text-[#D2B477] sm:text-base">
              AL-AMIN SCIENCE TECHNO PARK
            </p>

            {/* JUDUL */}
            <h1 className="text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
              Explore the Future
              <br />
              of Smart Farming
            </h1>

            {/* DESKRIPSI */}
            <p className="mt-7 max-w-[620px] text-lg leading-relaxed text-white/85 sm:text-xl">
              Jelajahi kawasan peternakan Science Techno Park Al-Amin
              melalui pengalaman virtual interaktif berbasis Roblox
            </p>

            {/* TOMBOL VIRTUAL TOUR */}
            <div className="mt-9">
              <a
                href="#kunjungan"
                className="inline-flex items-center gap-3 rounded-lg bg-[#D2B477] px-9 py-5 text-base font-bold text-[#103F32] transition-all duration-300 hover:-translate-y-1 hover:bg-[#E0C895] sm:text-lg"
              >
                <span aria-hidden="true">▶</span>
                Mulai Virtual Tour
              </a>
            </div>

            {/* INFORMASI PENDUKUNG */}
            <div className="mt-10 flex items-center gap-3 border-t border-white/20 pt-6">
              <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#D2B477]" />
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
