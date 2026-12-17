
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { VIRTUAL_TOUR_URL } from "../constants/links";

const menus = [
  { name: "Beranda", to: "/", type: "page" },
  { name: "Tentang Kami", to: "/tentang-kami", type: "page" },
  { name: "Peta Kawasan", to: "/peta-kawasan", type: "page" },
  { name: "Fasilitas", to: "/fasilitas", type: "page" },
  { name: "Berita & Kontak", to: "/berita-kontak", type: "page" },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  function renderMenu(menu) {
    const baseClass =
      "group relative w-fit pb-2 text-sm lg:text-base font-bold text-primary transition-colors duration-200 hover:text-accent after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:origin-left after:bg-accent after:transition-transform after:duration-300 after:content-['']";

    if (menu.type === "section") {
      return (
        <a
          key={menu.name}
          href={menu.to}
          onClick={() => setMenuOpen(false)}
          className={`${baseClass} after:scale-x-0 hover:after:scale-x-100`}
        >
          {menu.name}
        </a>
      );
    }

    return (
      <NavLink
        key={menu.name}
        to={menu.to}
        end={menu.to === "/"}
        onClick={() => setMenuOpen(false)}
        className={({ isActive }) =>
          `${baseClass} ${
            isActive
              ? "text-primary after:scale-x-100"
              : "after:scale-x-0 hover:after:scale-x-100"
          }`
        }
      >
        {menu.name}
      </NavLink>
    );
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background shadow-sm">
      <nav className="mx-auto flex min-h-[84px] max-w-[1440px] items-center justify-between px-6 lg:px-16">
        {/* LOGO */}
        <Link to="/" className="flex shrink-0 items-center gap-3">
          <img
            src="/logo1.png"
            alt="Logo Al-Amin"
            className="h-10 w-auto object-contain"
          />

          <img
            src="/logo2.png"
            alt="Logo Science Techno Park"
            className="h-10 w-auto object-contain"
          />
        </Link>

        {/* DESKTOP MENU */}
        <div className="hidden items-center gap-7 lg:flex xl:gap-9">
          {menus.map(renderMenu)}
        </div>

        {/* DESKTOP BUTTON */}
        <a
          href={VIRTUAL_TOUR_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden items-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white transition-all duration-200 hover:bg-primary/90 hover:shadow-md lg:inline-flex"
        >
          Mulai Virtual Tour
        </a>

        {/* MOBILE TOGGLE */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Tutup menu" : "Buka menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-border text-xl text-primary transition-colors duration-200 hover:bg-white lg:hidden"
        >
          {menuOpen ? "×" : "☰"}
        </button>
      </nav>

      {/* MOBILE MENU */}
      <div
        id="mobile-menu"
        aria-hidden={!menuOpen}
        className={`
          absolute left-0 top-full grid w-full
          bg-background shadow-lg lg:hidden
          transition-[grid-template-rows]
          duration-300 ease-in-out
          ${
            menuOpen
              ? "grid-rows-[1fr] border-t border-border"
              : "grid-rows-[0fr] border-t-0"
          }
        `}
      >
        <div className="min-h-0 overflow-hidden">
          <div
            className={`
              flex flex-col gap-5 px-6
              transition-[opacity,transform,padding]
              duration-200 ease-in-out
              ${
                menuOpen
                  ? "translate-y-0 py-5 opacity-100"
                  : "-translate-y-2 py-0 opacity-0"
              }
            `}
          >
            {menus.map(renderMenu)}

            {/* MOBILE VIRTUAL TOUR */}
            <a
              href={VIRTUAL_TOUR_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              tabIndex={menuOpen ? 0 : -1}
              className="w-fit rounded-full bg-primary px-5 py-3 text-sm font-semibold text-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:bg-primary/90"
            >
              Mulai Virtual Tour
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
