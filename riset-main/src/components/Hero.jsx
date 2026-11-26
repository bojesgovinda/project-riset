
import heroImage from "../assets/hero.png";

function Hero() {
  return (
    <section
      id="beranda"
      className="mx-auto max-w-[1440px] px-4 lg:px-6"
    >
      <div className="relative flex min-h-[480px] flex-col overflow-hidden rounded-2xl bg-primary lg:min-h-[510px] lg:flex-row lg:items-center">

        {/* KONTEN KIRI */}
        <div className="relative z-10 w-full px-7 pb-6 pt-14 sm:px-10 lg:w-[55%] lg:px-16 lg:py-16">

          <span className="mb-5 inline-block text-xs font-bold uppercase tracking-[0.2em] text-accent">
            Science Techno Park Al-Amin
          </span>

          <h1 className="max-w-[530px] text-4xl font-bold leading-[1.2] text-white md:text-5xl lg:text-[48px]">
            Jelajahi Al-Amin
            <br />
            Techno Park
            <br />
            
          </h1>

          <p className="mt-6 max-w-[420px] text-sm leading-relaxed text-white/75 md:text-base">
            Kenali kawasan, temukan berbagai potensi, dan jelajahi lingkungan Science Techno Park Al-Amin melalui pengalaman virtual berbasis Roblox.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#peta"
              className="rounded-lg bg-accent px-6 py-3.5 text-sm font-bold text-primary transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#D5B985]"
            >
              Jelajahi Kawasan
            </a>
          </div>
        </div>

        {/* GAMBAR KANAN */}
        <div className="relative h-[230px] w-full px-6 pb-6 lg:absolute lg:right-0 lg:top-0 lg:h-full lg:w-[48%] lg:p-8">
          <img
            src={heroImage}
            alt="Ilustrasi kawasan Science Techno Park Al-Amin"
            className="h-full w-full object-contain"
          />
        </div>

      </div>
    </section>
  );
}

export default Hero;
