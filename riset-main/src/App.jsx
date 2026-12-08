
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";

import Home from "./pages/Home";
import About from "./pages/About";
import PetaKawasan from "./pages/PetaKawasan";
import Fasilitas from "./pages/Fasilitas";
import BeritaKontak from "./pages/BeritaKontak";
import DetailBerita from "./pages/DetailBerita";

// Mengatur judul halaman browser
function PageTitle() {
  const location = useLocation();

  useEffect(() => {
    const titles = {
      "/": "Beranda | Al-Amin Techno Park",
      "/tentang-kami": "Tentang Kami | Al-Amin Techno Park",
      "/peta-kawasan": "Peta Kawasan | Al-Amin Techno Park",
      "/fasilitas": "Fasilitas | Al-Amin Techno Park",
      "/berita-kontak": "Berita & Kontak | Al-Amin Techno Park",
    };

    document.title =
      titles[location.pathname] || "Al-Amin | Science Techno Park";
  }, [location.pathname]);

  return null;
}

// Mengembalikan posisi halaman ke paling atas
function ScrollToTop() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });
  }, [location.pathname]);

  return null;
}

function App() {
  return (
    <BrowserRouter>
      <PageTitle />
      <ScrollToTop />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/tentang-kami" element={<About />} />
        <Route path="/peta-kawasan" element={<PetaKawasan />} />
        <Route path="/fasilitas" element={<Fasilitas />} />
        <Route path="/berita-kontak" element={<BeritaKontak />} />
        <Route path="/berita/:id" element={<DetailBerita />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
