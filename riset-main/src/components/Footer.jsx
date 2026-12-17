
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="w-full bg-primary text-white">
      <div className="mx-auto max-w-[1440px] px-6 pt-14 pb-8 lg:px-16">
        {/* FOOTER CONTENT */}
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-12">
          {/* IDENTITAS WEBSITE */}
          <div className="lg:col-span-1">
            <h2 className="text-xl font-bold tracking-wide">
              AL-AMIN
            </h2>

            <p className="mt-1 text-xs font-semibold tracking-[0.2em] text-accent">
              SCIENCE TECHNO PARK
            </p>

            <p className="mt-5 max-w-xs text-sm leading-7 text-white/70">
              Mengenal dan menjelajahi potensi Al-Amin Science Techno
              Park melalui pengalaman edukasi, eksplorasi, dan teknologi
              digital.
            </p>
          </div>

          {/* NAVIGASI */}
          <div>
            <h3 className="mb-5 text-base font-bold">
              Navigasi
            </h3>

            <ul className="space-y-3 text-sm text-white/70">
              <li>
                <Link
                  to="/"
                  className="transition-colors hover:text-accent"
                >
                  Beranda
                </Link>
              </li>

              <li>
                <Link
                  to="/tentang-kami"
                  className="transition-colors hover:text-accent"
                >
                  Tentang Kami
                </Link>
              </li>

              <li>
                <Link
                  to="/peta-kawasan"
                  className="transition-colors hover:text-accent"
                >
                  Peta Kawasan
                </Link>
              </li>

              <li>
                <Link
                  to="/fasilitas"
                  className="transition-colors hover:text-accent"
                >
                  Fasilitas
                </Link>
              </li>

              <li>
                <Link
                  to="/berita-kontak"
                  className="transition-colors hover:text-accent"
                >
                  Berita & Kontak
                </Link>
              </li>
            </ul>
          </div>

          {/* KONTAK */}
          <div>
            <h3 className="mb-5 text-base font-bold">
              Hubungi Kami
            </h3>

            <ul className="space-y-4 text-sm text-white/70">
              <li className="flex items-start gap-3">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="19"
                  height="19"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="mt-0.5 shrink-0 text-accent"
                >
                  <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
                  <circle cx="12" cy="10" r="2.5" />
                </svg>

                <span>
                  AL AMIN Science Techno Park
                  <br />
                  <span className="text-xs text-white/50">
                    Jl. Berdikari Dusun 3 no 200 Buluhipes, Sampe Cita, Kec. Kutalimbaru, Kabupaten Deli Serdang, Sumatera Utara 20354
                  </span>
                </span>
              </li>

              <li className="flex items-start gap-3">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="19"
                  height="19"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="mt-0.5 shrink-0 text-accent"
                >
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="m3 7 9 6 9-6" />
                </svg>

                <span>
                  <a
                    href="mailto:email@gmail.com"
                    className="transition-colors hover:text-accent"
                  >
                    al-amintechnopark@gmail.com
                  </a>
                  <br />
                  <span className="text-xs text-white/50">
                    Email resmi pengelola
                  </span>
                </span>
              </li>

              <li className="flex items-start gap-3">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="19"
                  height="19"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="mt-0.5 shrink-0 text-accent"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.35 1.9.69 2.8a2 2 0 0 1-.45 2.11L8.08 9.92a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.84.57 2.8.69A2 2 0 0 1 22 16.92Z" />
                </svg>

                <a
                  href="tel:+620000000000"
                  className="transition-colors hover:text-accent"
                >
                  +62 812-3456-7890
                </a>
              </li>
            </ul>
          </div>

          {/* MEDIA SOSIAL */}
          <div>
            <h3 className="mb-5 text-base font-bold">
              Ikuti Kami
            </h3>

            <p className="mb-5 text-sm leading-6 text-white/70">
              Ikuti media sosial kami untuk mendapatkan informasi dan
              aktivitas terbaru dari AL AMIN Science Techno Park.
            </p>

            <div className="flex items-center gap-3">
              {/* INSTAGRAM */}
              <a
                href="https://www.instagram.com/unpabofficial?gwpx=NTJta3E1Z2Rjc3Rk"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 transition-all hover:border-accent hover:bg-accent hover:text-primary"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="19"
                  height="19"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <path d="M17.5 6.5h.01" />
                </svg>
              </a>

              {/* FACEBOOK */}
              <a
                href="https://www.facebook.com/share/1aPNWouZqU/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 transition-all hover:border-accent hover:bg-accent hover:text-primary"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="19"
                  height="19"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>

              {/* YOUTUBE */}
              <a
                href="https://youtube.com/@unpabtv?si=C29bwjXJsKtcu0hR"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 transition-all hover:border-accent hover:bg-accent hover:text-primary"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="19"
                  height="19"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58Z" />
                  <path d="m9.75 15.02 5.75-3.02-5.75-3.02z" />
                </svg>
              </a>

              {/* TIKTOK */}
              <a
                href="https://www.tiktok.com/@unpabofficial?_r=1&_t=ZS-9CIYYPWDSqq"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 transition-all hover:border-accent hover:bg-accent hover:text-primary"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="19"
                  height="19"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M9 12a4 4 0 1 0 4 4V3c1 3 3 5 6 5" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* GARIS PEMISAH */}
        <div className="my-10 border-t border-white/15" />

        {/* COPYRIGHT */}
        <div className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-white/60">
            © {new Date().getFullYear()} Al-Amin Science Techno Park.
            All rights reserved.
          </p>

          <p className="text-xs text-white/60">
            Dikembangkan sebagai media informasi dan eksplorasi digital.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
