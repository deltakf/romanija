import { createFileRoute, Link } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/ketering")({
  component: KeteringPage,
  head: () => ({
    meta: [
      { title: "Ketering | Restoran Romanija" },
      { name: "description", content: "Profesionalni ketering servis za sve prilike — od poslovnih sastanaka do svadbi i porodičnih proslava." },
    ],
  }),
});

const included = [
  "Konsultacije sa kuvarom",
  "Dostava i postavka",
  "Profesionalni servis",
  "Posuđe i pribor",
  "Tematske dekoracije",
  "Konobarska usluga po želji",
];
const types = [
  { title: "Korporativni", text: "Doručci, ručkovi i koktel sastanci za poslovne prilike." },
  { title: "Privatne proslave", text: "Rođendani, godišnjice, krštenja i intimna slavlja." },
  { title: "Svadbe", text: "Vrhunski meniji za vaš najvažniji dan, do 350 gostiju." },
  { title: "Specijalni eventi", text: "Brendirana iskustva, gastronomske degustacije, otvaranja." },
];
const steps = [
  { n: "01", title: "Konsultacija", text: "Razgovaramo o broju gostiju, datumu, mestu i tipu menija koji vam najviše odgovara." },
  { n: "02", title: "Personalizovana ponuda", text: "Sastavljamo meni i ponudu prilagođenu vašoj prilici i budžetu." },
  { n: "03", title: "Realizacija", text: "Naš tim dolazi na lokaciju, postavlja, servira i brine o svim detaljima." },
];

function KeteringPage() {
  return (
    <SiteLayout>
      <PageHero
        label="Ketering"
        title="Ukusi koji putuju"
        subtitle="Vrhunska kuhinja gde god vam treba — od poslovnih ručkova do svečanih gala večeri."
        image="https://romanija.rs/wp-content/uploads/2025/05/restoran-ketering-hala-za-proslave-romanija-20.webp"
      />

      <section className="bg-warm-white py-28">
        <div className="max-w-[1300px] mx-auto px-6 lg:px-12 grid md:grid-cols-2 gap-16 items-center">
          <Reveal>
            <p className="label-gold mb-5">O usluzi</p>
            <h2 className="font-display text-4xl md:text-5xl text-dark leading-[1.08]">
              Vaš događaj — <em className="text-gold">naš teren</em>.
            </h2>
            <p className="mt-8 text-muted-warm leading-[1.85]">
              Donosimo restoransko iskustvo direktno na vašu lokaciju. Brinemo o svemu — od
              konsultacija sa kuvarom, preko transporta i postavke, do servisa i čišćenja.
              Vi se posvećujete gostima, mi se posvećujemo svemu ostalom.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <ul className="grid grid-cols-2 gap-4">
              {included.map((f) => (
                <li key={f} className="flex items-start gap-3 text-sm text-dark">
                  <Check size={16} className="text-gold mt-1 shrink-0" />
                  {f}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="bg-cream py-28">
        <div className="max-w-[1300px] mx-auto px-6 lg:px-12">
          <Reveal>
            <p className="label-gold text-center mb-4">Vrste keteringa</p>
            <h2 className="font-display text-4xl md:text-5xl text-dark text-center mb-16">
              Za svaku <em className="text-gold">priliku</em>
            </h2>
          </Reveal>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {types.map((t, i) => (
              <Reveal key={t.title} delay={i * 0.08}>
                <div className="bg-warm-white p-8 h-full border-b-2 border-transparent hover:border-gold transition-colors">
                  <h3 className="font-display text-2xl text-dark mb-3">{t.title}</h3>
                  <p className="text-sm text-muted-warm leading-relaxed">{t.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-dark text-cream grain relative py-28">
        <div className="relative max-w-[1200px] mx-auto px-6 lg:px-12">
          <Reveal>
            <p className="label-gold text-center mb-4">Kako funkcioniše</p>
            <h2 className="font-display text-4xl md:text-5xl text-warm-white text-center mb-16">
              Tri <em className="text-gold-light">koraka</em>
            </h2>
          </Reveal>
          <div className="grid md:grid-cols-3 gap-10">
            {steps.map((s, i) => (
              <Reveal key={s.n} delay={i * 0.12}>
                <div className="border-t border-gold/30 pt-8">
                  <span className="font-display italic text-gold text-2xl">{s.n}</span>
                  <h3 className="font-display text-3xl text-warm-white mt-4 mb-3">{s.title}</h3>
                  <p className="text-cream/70 leading-relaxed">{s.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="text-center mt-20">
            <Link
              to="/kontakt"
              className="inline-block border border-gold text-gold px-10 py-4 rounded-full tracking-[0.22em] uppercase text-xs hover:bg-gold hover:text-dark transition-colors"
            >
              Zatražite ponudu
            </Link>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}