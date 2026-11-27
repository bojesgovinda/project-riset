
import heroImage from "../assets/hero.png";

function Hero() {
  return (
    <section
      id="beranda"
      className="mx-auto w-full max-w-[1440px] px-4 lg:px-6"
    >
      <div className="relative isolate overflow-hidden rounded-2xl bg-primary">

        {/* DEKORASI BACKGROUND */}
        <div className="pointer-events-none absolute -right-24 -top-32 h-[380px] w-[380px] rounded-full border border-white/10" />
        <div className="pointer-events-none absolute -right-10 -top-16 h-[260px] w-[260px] rounded-full border border-white/10" />

        <div className="relative grid grid-cols-1 items-center lg:h-[440px] lg:grid-cols-2">

          {/* KONTEN KIRI */}
          <div className="relative z-10 px-7 pb-5 pt-8 sm:px-10 lg:px-12 lg:py-6">

            <p className="mb-5 text-xs font-bold uppercase tracking-[0.18em] text-accent">
              AL-AMIN SCIENCE TECHNO PARK
            </p>

            <h1 className="max-w-[540px] text-3xl font-bold leading-[1.15] tracking-tight text-white sm:text-4xl lg:text-[44px]">
  Jelajahi AL AMIN
  <br />
  Science Techno Park
</h1>

            <p className="mt-5 max-w-[460px] text-sm leading-7 text-white/70">
              Kenali kawasan, temukan berbagai potensi, dan jelajahi
              lingkungan Science Techno Park Al-Amin melalui pengalaman
              virtual berbasis Roblox.
            </p>


<div className="mt-5 flex flex-wrap items-center gap-3">
  {/* TOMBOL UTAMA: VIRTUAL TOUR */}
  <a
    href="#kunjungan"
    className="inline-flex items-center gap-3 rounded-lg bg-accent px-7 py-3.5 text-sm font-bold text-primary transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#D5B985]"
  >
    <span aria-hidden="true">▶</span>
    Mulai Virtual Tour
  </a>
</div>


            {/* INFORMASI PENDUKUNG */}
            <div className="mt-7 hidden items-center gap-3 border-t border-white/15 pt-5 sm:flex">
              <span className="h-2 w-2 shrink-0 rounded-full bg-accent" />
              <p className="text-xs text-white/65">
                Media informasi dan eksplorasi kawasan secara digital
              </p>
            </div>
          </div>

          {/* GAMBAR KANAN */}
          <div className="relative flex h-[230px] items-center justify-center px-6 pb-7 sm:h-[280px] lg:h-full lg:px-7 lg:py-8">

            <div className="relative h-full max-h-[320px] w-full overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-2 shadow-xl">

              <img
                src={heroImage}
                alt="Ilustrasi kawasan Science Techno Park Al-Amin"
                className="h-full w-full rounded-xl object-contain"
              />

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Hero;
