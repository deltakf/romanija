import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Award, HeartHandshake, Sparkles, UtensilsCrossed } from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { Counter } from "@/components/site/Counter";

export const Route = createFileRoute("/o-nama")({
  head: () => ({
    meta: [
      { title: "O nama | Restoran Romanija" },
      {
        name: "description",
        content:
          "Porodični restoran Romanija od 1999. godine — privatna mesara, topla atmosfera i bašta sa fontanom u Jakovu.",
      },
      { property: "og:title", content: "O nama | Restoran Romanija" },
      {
        property: "og:description",
        content:
          "Više od dve decenije posvećenosti kvalitetu, tradiciji i gostoprimstvu.",
      },
      {
        property: "og:image",
        content:
          "https://romanija.rs/wp-content/uploads/2025/07/romanija-ambijent-1.webp",
      },
    ],
  }),
  component: ONamaPage,
});

const stats = [
  { n: 25, suffix: "+", label: "Godina poslovanja" },
  { n: 1250, suffix: "+", label: "Pozitivnih recenzija" },
  { n: 300000, suffix: "+", label: "Posluženih gostiju" },
  { n: 350, suffix: "", label: "Mesta u sali" },
];

const values = [
  {
    icon: Award,
    title: "Kvalitet",
    text: "Meso iz naše privatne mesare koja posluje od 1999. godine — bez kompromisa, svakog dana.",
  },
  {
    icon: Sparkles,
    title: "Tradicija",
    text: "Recepti i ukusi koji se pamte, prenose i neguju kroz generacije naše porodice.",
  },
  {
    icon: HeartHandshake,
    title: "Gostoprimstvo",
    text: "Topla atmosfera u kojoj se svaki gost oseća kao kod kuće — od prvog do poslednjeg trenutka.",
  },
  {
    icon: UtensilsCrossed,
    title: "Iskustvo",
    text: "Više od dve decenije iza nas, isti konobari, ista posvećenost i pažnja prema detaljima.",
  },
];

function ONamaPage() {
  return (
    <SiteLayout>
      <PageHero
        label="O nama"
        title="Priča duga preko dve decenije"
        subtitle="Porodični restoran, privatna mesara i sala za proslave — sve na jednom mestu, sa istom posvećenošću od 1999. godine."
        image="https://romanija.rs/wp-content/uploads/2025/07/romanija-ambijent-1.webp"
      />

      {/* Ko smo mi */}
      <section className="bg-warm-white py-28 lg:py-40">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 grid md:grid-cols-2 gap-16 items-center">
          <Reveal>
            <div className="relative aspect-[4/5] overflow-hidden">
              <img
                src="https://romanija.rs/wp-content/uploads/2025/05/restoran-romanija-2.webp"
                alt="Restoran Romanija"
                className="w-full h-full object-cover"
              />
              <div className="absolute -bottom-6 -left-6 hidden md:block w-40 h-40 border border-gold" />
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="label-gold mb-6">Ko smo mi?</p>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl leading-[1.08] text-dark">
              Porodični dom <em className="text-gold">ukusa</em> od 1999.
            </h2>
            <div className="mt-8 space-y-5 text-muted-warm text-base lg:text-lg leading-[1.85] max-w-xl">
              <p>
                Restoran Romanija u Jakovu nastao je iz ljubavi prema dobrom zalogaju i toploj
                atmosferi. Od samog osnivanja oslanjamo se na našu privatnu mesaru — nadaleko
                čuvenu po kvalitetu mesa koje stiže direktno na sto naših gostiju.
              </p>
              <p>
                Bašta sa fontanom, prijatan ambijent i pažljivo biran enterijer čine Romaniju
                pravim mestom za beg od svakodnevice — bilo da dolazite na ručak u dvoje, porodični
                obrok ili veliku proslavu u našoj sali.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Naša misija */}
      <section className="relative bg-dark text-cream grain py-28 lg:py-36 overflow-hidden">
        <div className="relative max-w-3xl mx-auto px-6 text-center">
          <Reveal>
            <p className="label-gold mb-6">Naša misija</p>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl leading-[1.08] text-warm-white">
              Kvalitet bez <em className="text-gold-light">kompromisa</em>.
            </h2>
            <p className="mt-8 text-cream/80 text-base lg:text-lg leading-[1.9]">
              Verujemo da se gostoprimstvo ne meri rečima već osećajem. Naša misija je jednostavna —
              da svaki gost koji prekorači prag Romanije oseti se kao kod kuće, a svaki tanjir koji
              napusti našu kuhinju nosi pečat predanosti, tradicije i besprekornog kvaliteta.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-cream py-24">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-gold/25">
            {stats.map((s, i) => (
              <Reveal key={i} delay={i * 0.1}>
                <div className="text-center px-4 py-10 lg:py-4">
                  <div className="font-display text-gold text-5xl md:text-6xl lg:text-7xl">
                    <Counter to={s.n} suffix={s.suffix} />
                  </div>
                  <p className="mt-4 text-muted-warm tracking-[0.22em] uppercase text-xs">
                    {s.label}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-warm-white py-28 lg:py-36">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <Reveal>
            <div className="text-center mb-20">
              <p className="label-gold mb-4">Naše vrednosti</p>
              <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-dark max-w-3xl mx-auto leading-[1.08]">
                Ono što nas <em className="text-gold">definiše</em>
              </h2>
            </div>
          </Reveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.1}>
                <article className="group h-full bg-cream p-8 lg:p-10 border-b-2 border-transparent hover:border-gold transition-all duration-500 hover:-translate-y-2">
                  <v.icon size={32} className="text-gold mb-6" strokeWidth={1.4} />
                  <h3 className="font-display text-2xl lg:text-3xl text-dark mb-3">{v.title}</h3>
                  <p className="text-sm text-muted-warm leading-relaxed">{v.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative bg-dark text-cream grain overflow-hidden py-28 lg:py-36">
        <div className="relative max-w-3xl mx-auto px-6 text-center">
          <Reveal>
            <p className="label-gold mb-6">Dobrodošli</p>
            <h2 className="font-display text-4xl md:text-6xl leading-[1.05] text-warm-white">
              Rezervišite svoj <em className="text-gold-light">sto</em>
            </h2>
            <p className="mt-8 text-cream/75 text-base lg:text-lg leading-relaxed max-w-xl mx-auto">
              Pridružite se hiljadama zadovoljnih gostiju i doživite Romaniju iz prve ruke.
            </p>
            <Link
              to="/kontakt"
              className="mt-12 inline-flex items-center gap-3 bg-gold text-dark px-10 py-4 rounded-full tracking-[0.22em] uppercase text-xs hover:bg-gold-light transition-colors"
            >
              Rezervišite svoj sto <ArrowRight size={14} />
            </Link>
          </Reveal>
        </div>
      </section>
    </SiteLayout>
  );
}