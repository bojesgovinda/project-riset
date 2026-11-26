function Footer() {
  return (
    <footer className="w-full bg-primary text-white">
      <div className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6 md:py-7 lg:px-16">
        <div className="flex flex-col items-center justify-between gap-5 md:flex-row md:gap-4">

          {/* IDENTITAS */}
          <div className="text-center md:text-left">
            <h2 className="text-sm font-bold tracking-wide sm:text-base">
              AL AMIN / SCIENCE TECHNO PARK
            </h2>
          </div>

          {/* TAGLINE */}
          <div className="text-center">
            <p className="text-xs text-white/75 sm:text-sm">
              Belajar. Bermain. Terhubung dengan alam.
            </p>
          </div>

          {/* COPYRIGHT */}
          <div className="text-center md:text-right">
            <p className="text-[10px] tracking-wide text-white/60 sm:text-xs">
              KONSEP EKSPLORASI DIGITAL · 2026
            </p>
          </div>

        </div>
      </div>
    </footer>
  );
}

export default Footer;
