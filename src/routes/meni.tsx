import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SiteLayout } from "@/components/site/SiteLayout";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/meni")({
  component: MenuPage,
  head: () => ({
    meta: [
      { title: "Meni | Restoran Romanija" },
      { name: "description", content: "Meni za restoran i ketering — vrhunska srpska kuhinja, specijaliteti od mesa iz privatne mesare." },
    ],
  }),
});

type Item = { name: string; desc: string; price: string };
type Section = { title: string; items: Item[] };

const restoranMenu: Section[] = [
  {
    title: "Predjela",
    items: [
      { name: "Njeguška pršuta", desc: "Sušena pršuta sa Njeguša, mladi kajmak, hleb iz krušne peći.", price: "1.290 RSD" },
      { name: "Karpaćo od dimljene govedine", desc: "Tanko sečena dimljena govedina, rukola, parmezan, maslinovo ulje.", price: "1.190 RSD" },
      { name: "Kajmak iz krušne peći", desc: "Domaći kajmak posluženi sa proju i mladim lukom.", price: "690 RSD" },
    ],
  },
  {
    title: "Glavna jela",
    items: [
      { name: "Njeguški stek", desc: "Svinjski file rolovan sa Njeguškom pršutom prekriven sosom od kajmaka, poslužen uz aromatizovani hrskavi krompir.", price: "1.890 RSD" },
      { name: "Piletina sa dimljenom gaudom", desc: "Pileći file prekriven dimljenom gaudom i Njeguškom pršutom u nana sosu, poslužen uz začinjeni pire od krompira i španaca.", price: "1.690 RSD" },
      { name: "Mix plata", desc: "Karađorđeve šnicle, piletina u susamu, leskovački uštipak, rolovana svinjska vešalica, uz hrskavi domaćinski krompir i tartar sos.", price: "2.490 RSD" },
      { name: "Karađorđeva šnicla", desc: "Punjena kajmakom, panirana, poslužena uz krompir i tartar sos.", price: "1.490 RSD" },
    ],
  },
  {
    title: "Salate",
    items: [
      { name: "Cezar salata", desc: "Mix zelenih salata sa grilovanom piletinom i hrskavom slaninicom posut parmezanom i najfinijim kremastim dresingom.", price: "990 RSD" },
      { name: "Šopska salata", desc: "Paradajz, krastavac, paprika, luk, sir.", price: "590 RSD" },
    ],
  },
  {
    title: "Dezerti",
    items: [
      { name: "Domaći krempita", desc: "Klasik srpske poslastičarske tradicije.", price: "490 RSD" },
      { name: "Vanil sladoled sa karamelom", desc: "Domaća vanila, slani karamel, prepečeni lešnici.", price: "590 RSD" },
    ],
  },
];

const keteringMenu: Section[] = [
  {
    title: "Hladne plate",
    items: [
      { name: "Plata sa pršutom i sirevima", desc: "Selekcija domaćih sireva i pršuta, masline, suvo voće.", price: "Po dogovoru" },
      { name: "Mediteranska plata", desc: "Tunjevina, lososa, antipasti, marinirano povrće.", price: "Po dogovoru" },
    ],
  },
  {
    title: "Tople specijalitete",
    items: [
      { name: "Vešalica sa roštilja", desc: "Marinada od bilja, posluženo na žaru.", price: "Po dogovoru" },
      { name: "Pečeno prase / jagnje", desc: "Tradicionalno pečenje sa ražnja.", price: "Po dogovoru" },
    ],
  },
  {
    title: "Slatki sto",
    items: [
      { name: "Asortiman sitnih kolača", desc: "Bajadera, vanilice, krempita, čokoladne pločice.", price: "Po dogovoru" },
      { name: "Voćna fontana", desc: "Sezonsko voće sa toplom čokoladom.", price: "Po dogovoru" },
    ],
  },
];

const tabs = [
  { id: "restoran", label: "Meni za restoran", data: restoranMenu },
  { id: "ketering", label: "Meni za ketering", data: keteringMenu },
] as const;

function MenuPage() {
  const [active, setActive] = useState<(typeof tabs)[number]["id"]>("restoran");
  const current = tabs.find((t) => t.id === active)!;

  return (
    <SiteLayout>
      <PageHero
        label="Meni"
        title="Tasting menu"
        subtitle="Selekcija jela koja odražavaju tradiciju, posvećenost i kvalitet sastojaka."
        image="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=2400&q=80"
      />

      <section className="bg-dark text-cream grain relative py-24">
        <div className="relative max-w-[1100px] mx-auto px-6">
          {/* Tabs */}
          <div className="flex justify-center gap-12 mb-20 border-b border-gold/20 pb-1 relative">
            {tabs.map((t) => (
              <button
                key={t.id}
                onClick={() => setActive(t.id)}
                className={`relative pb-4 text-xs lg:text-sm tracking-[0.25em] uppercase transition-colors ${
                  active === t.id ? "text-gold" : "text-cream/60 hover:text-cream"
                }`}
              >
                {t.label}
                {active === t.id && (
                  <motion.div
                    layoutId="tab-underline"
                    className="absolute -bottom-px left-0 right-0 h-px bg-gold"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.5 }}
              className="space-y-20"
            >
              {current.data.map((sec) => (
                <div key={sec.title}>
                  <h2 className="font-display italic text-gold text-3xl md:text-4xl text-center mb-12">
                    {sec.title}
                  </h2>
                  <ul className="space-y-8 max-w-3xl mx-auto">
                    {sec.items.map((it) => (
                      <li key={it.name} className="flex gap-6 items-baseline">
                        <div className="flex-1">
                          <div className="flex items-baseline gap-4">
                            <h3 className="font-display text-warm-white text-2xl">{it.name}</h3>
                            <span className="flex-1 border-b border-dotted border-gold/30" />
                            <span className="font-display text-gold text-xl">{it.price}</span>
                          </div>
                          <p className="mt-2 text-sm text-cream/70 leading-relaxed max-w-2xl">{it.desc}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>

          <Reveal>
            <p className="text-center mt-20 text-cream/60 text-sm font-display italic">
              Cene su informativne i mogu biti predmet promene.
            </p>
          </Reveal>
        </div>
      </section>
    </SiteLayout>
  );
}