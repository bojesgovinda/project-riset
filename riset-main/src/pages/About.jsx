
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function About() {
  return (
    <main className="min-h-screen bg-background flex flex-col">
      <Navbar />

      {/* HERO TENTANG KAMI */}
      <section className="mx-auto w-full max-w-[1440px] px-6 pb-16 pt-0 lg:px-16">
        <div className="rounded-2xl bg-primary p-7 md:p-12 lg:p-16">
          <p className="mb-6 text-xs font-bold tracking-[0.2em] text-accent">
            MENGENAL AL AMIN
          </p>

          <h1 className="max-w-3xl text-4xl font-bold leading-tight text-white md:text-5xl lg:text-6xl">
            Mengenal lebih dekat dunia sains dan alam.
          </h1>

          <p className="mt-7 max-w-2xl text-sm leading-relaxed text-white/75 md:text-base">
            AL AMIN Science Techno Park merupakan ruang untuk mengenal sains,
            menjelajahi alam, dan mendapatkan pengalaman belajar yang menarik.
          </p>
        </div>
      </section>

      {/* TENTANG AL AMIN */}
      <section className="mx-auto w-full max-w-[1440px] px-6 pb-20 lg:px-16">
        <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-2">
          <div>
            <p className="mb-4 text-xs font-bold tracking-widest text-accent">
              TENTANG KAMI
            </p>

            <h2 className="text-3xl font-bold leading-tight text-primary md:text-4xl">
              Belajar, bermain, dan terhubung dengan alam.
            </h2>

            <p className="mt-6 text-sm leading-7 text-muted">
              Halaman ini menjadi tempat untuk mengenal lebih jauh AL AMIN
              Science Techno Park, konsep kawasan, serta pengalaman yang
              dapat ditemukan oleh pengunjung.
            </p>
          </div>

          <div className="flex min-h-[280px] items-center justify-center rounded-2xl border border-border bg-surface p-8 md:min-h-[350px]">
            <div className="text-center">
              <h3 className="text-3xl font-bold text-primary md:text-4xl">
                AL AMIN
              </h3>

              <p className="mt-3 text-xs tracking-[0.3em] text-muted">
                SCIENCE TECHNO PARK
              </p>

              <div className="mx-auto mt-5 h-1 w-12 rounded-full bg-accent" />
            </div>
          </div>
        </div>
      </section>

      {/* NILAI UTAMA */}
      <section className="mx-auto w-full max-w-[1440px] px-6 pb-20 lg:px-16">
        <div className="mb-8">
          <p className="mb-3 text-xs font-bold tracking-widest text-accent">
            NILAI KAMI
          </p>

          <h2 className="text-3xl font-bold text-primary">
            Apa yang ingin kami hadirkan?
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {[
            {
              number: "01",
              title: "Eksplorasi",
              description:
                "Mendorong rasa ingin tahu melalui pengalaman menjelajahi lingkungan.",
            },
            {
              number: "02",
              title: "Edukasi",
              description:
                "Menghadirkan pengalaman belajar sains dan alam secara menarik.",
            },
            {
              number: "03",
              title: "Konservasi",
              description:
                "Mengenalkan pentingnya menjaga alam dan lingkungan.",
            },
          ].map((item) => (
            <div
              key={item.number}
              className="rounded-xl border border-border bg-surface p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
            >
              <p className="text-sm font-bold text-accent">
                {item.number}
              </p>

              <h3 className="mt-5 text-xl font-bold text-primary">
                {item.title}
              </h3>

              <p className="mt-3 text-sm leading-6 text-muted">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}

export default About;
