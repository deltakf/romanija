import { createFileRoute, Link } from "@tanstack/react-router";
import { Check, Users } from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/sala-za-dogadjaje")({
  component: SalaPage,
  head: () => ({
    meta: [
      { title: "Sala za događaje | Restoran Romanija" },
      { name: "description", content: "Elegantna sala kapaciteta do 350 gostiju — svadbe, rođendani, korporativni eventi i seminari u Jakovu." },
    ],
  }),
});

const occasions = ["Svadbe", "Rođendani", "Korporativni eventi", "Seminari", "Krštenja", "Godišnjice"];
const features = [
  "Kapacitet do 350 gostiju",
  "Profesionalna ozvučenje i rasveta",
  "Bina i prostor za bend ili DJ-a",
  "Posveta organizator događaja",
  "Specijalizovani meniji i ketering",
  "Privatni parking za goste",
  "Klima i sopstveni HVAC sistem",
  "Mogućnost dekoracije po želji",
];
const galleryImgs = [
  "https://romanija.rs/wp-content/uploads/2025/05/restoran-ketering-hala-za-proslave-romanija-31.webp",
  "https://romanija.rs/wp-content/uploads/2025/05/restoran-ketering-hala-za-proslave-romanija-20.webp",
  "https://romanija.rs/wp-content/uploads/2025/07/romanija-ambijent-1.webp",
  "https://romanija.rs/wp-content/uploads/2025/05/restoran-romanija.webp",
];

function SalaPage() {
  return (
    <SiteLayout>
      <PageHero
        label="Sala za događaje"
        title="Vaš trenutak, naš ambijent"
        subtitle="Elegantan prostor sa kapacitetom do 350 gostiju, dizajniran za nezaboravne proslave."
        image="https://romanija.rs/wp-content/uploads/2025/05/restoran-ketering-hala-za-proslave-romanija-31.webp"
      />

      <section className="bg-warm-white py-28 lg:py-36">
        <div className="max-w-[1300px] mx-auto px-6 lg:px-12 grid md:grid-cols-2 gap-16 items-center">
          <Reveal>
            <p className="label-gold mb-5">Kapacitet</p>
            <h2 className="font-display text-4xl md:text-6xl text-dark leading-[1.05]">
              Do <em className="text-gold">350 gostiju</em> u jednom prostoru.
            </h2>
            <p className="mt-8 text-muted-warm leading-[1.85] max-w-xl">
              Naša svečana sala spaja klasičnu eleganciju i savremenu funkcionalnost. Bilo da
              planirate intimno slavlje za pedesetak ljudi ili veliku svadbu — prilagodićemo
              prostor, meni i atmosferu vašoj viziji.
            </p>
            <div className="mt-10 flex items-center gap-3 text-gold">
              <Users size={22} />
              <span className="font-display italic text-lg">350 mesta · jedna posveta</span>
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="aspect-[4/5] overflow-hidden">
              <img
                src="https://romanija.rs/wp-content/uploads/2025/05/restoran-ketering-hala-za-proslave-romanija-20.webp"
                alt="Sala za proslave"
                className="w-full h-full object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-cream py-28">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-12">
          <Reveal>
            <p className="label-gold text-center mb-4">Prilike</p>
            <h2 className="font-display text-4xl md:text-5xl text-dark text-center mb-16">
              Za svaki <em className="text-gold">važan</em> trenutak
            </h2>
          </Reveal>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {occasions.map((o, i) => (
              <Reveal key={o} delay={i * 0.06}>
                <div className="bg-warm-white border border-gold/15 px-8 py-10 text-center hover:border-gold transition-colors">
                  <p className="font-display text-2xl text-dark">{o}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-dark text-cream grain relative py-28">
        <div className="relative max-w-[1200px] mx-auto px-6 lg:px-12 grid md:grid-cols-2 gap-16">
          <Reveal>
            <p className="label-gold mb-5">Šta uključuje</p>
            <h2 className="font-display text-4xl md:text-5xl text-warm-white leading-[1.1]">
              Sve što vam je <em className="text-gold-light">potrebno</em>.
            </h2>
            <p className="mt-6 text-cream/70 leading-relaxed">
              Profesionalan tim koji se brine o svakom detalju, od ozvučenja do raspoređivanja
              cveća, kako biste uživali zajedno sa vašim gostima.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <ul className="space-y-4">
              {features.map((f) => (
                <li key={f} className="flex items-start gap-4">
                  <span className="mt-1 h-6 w-6 shrink-0 rounded-full border border-gold flex items-center justify-center">
                    <Check size={12} className="text-gold" />
                  </span>
                  <span className="text-cream/90">{f}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="bg-warm-white py-28">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <Reveal>
            <p className="label-gold text-center mb-4">Galerija</p>
            <h2 className="font-display text-4xl md:text-5xl text-dark text-center mb-16">
              Pogled na <em className="text-gold">salu</em>
            </h2>
          </Reveal>
          <div className="grid md:grid-cols-2 gap-4">
            {galleryImgs.map((src, i) => (
              <Reveal key={src} delay={i * 0.08}>
                <div className="overflow-hidden">
                  <img src={src} alt="" className="w-full h-[420px] object-cover hover:scale-105 transition-transform duration-1000" />
                </div>
              </Reveal>
            ))}
          </div>
          <div className="text-center mt-16">
            <Link
              to="/kontakt"
              className="inline-block bg-gold text-dark px-10 py-4 rounded-full tracking-[0.22em] uppercase text-xs hover:bg-gold-light transition-colors"
            >
              Rezervišite salu
            </Link>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}