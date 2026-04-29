import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowDown, ArrowRight, MapPin, Phone, Mail, Clock, Plus, Star } from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Reveal } from "@/components/site/Reveal";
import { Marquee } from "@/components/site/Marquee";
import { Counter } from "@/components/site/Counter";

export const Route = createFileRoute("/")({
  component: Index,
});

const HERO_IMG =
  "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=2400&q=80";

const heroWords = "Mesto ukusa, tradicije i proslava.".split(" ");

const dishes = [
  {
    name: "Njeguški stek",
    desc: "Svinjski file rolovan sa Njeguškom pršutom prekriven sosom od kajmaka, poslužen uz aromatizovani hrskavi krompir.",
    img: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Piletina sa dimljenom gaudom",
    desc: "Pileći file prekriven dimljenom gaudom i Njeguškom pršutom u nana sosu, poslužen uz začinjeni pire od krompira i španaca.",
    img: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Cezar salata",
    desc: "Mix zelenih salata sa grilovanom piletinom i hrskavom slaninicom posut parmezanom i najfinijim kremastim dresingom.",
    img: "https://images.unsplash.com/photo-1550304943-4f24f54ddde9?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Mix plata",
    desc: "Karađorđeve šnicle, piletina u susamu, leskovački uštipak, rolovana svinjska vešalica, uz hrskavi domaćinski krompir i tartar sos.",
    img: "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?auto=format&fit=crop&w=900&q=80",
  },
];

const reviews = [
  { quote: "Odlična hrana, piće, slatkiši.", name: "Sanja", role: "Gost" },
  {
    quote:
      "Videti iste konobare na istom mestu, godinama, za mene je dobar znak! Hrana je uvek dobra, a usluga odlična. Uvek ćemo se vraćati.",
    name: "Rade Stevanović",
    role: "Srem",
  },
  {
    quote:
      "XL BBQ platter for 5 persons — impressive. Only €26. Waiter Kurt spoke excellent English and was very friendly. Well done.",
    name: "Denisse Micaleff",
    role: "Customer",
  },
];

const galleryImgs = [
  "https://romanija.rs/wp-content/uploads/2025/05/restoran-romanija-2.webp",
  "https://romanija.rs/wp-content/uploads/2025/05/restoran-romanija.webp",
  "https://romanija.rs/wp-content/uploads/2025/07/romanija-ambijent-1.webp",
  "https://romanija.rs/wp-content/uploads/2025/05/restoran-ketering-hala-za-proslave-romanija-31.webp",
  "https://romanija.rs/wp-content/uploads/2025/05/restoran-ketering-hala-za-proslave-romanija-20.webp",
  "https://romanija.rs/wp-content/uploads/2025/07/romanija-hrana.webp",
];

function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 700], [0, 150]);
  const easing = [0.22, 1, 0.36, 1] as const;

  return (
    <section ref={ref} className="relative h-screen w-full overflow-hidden bg-dark text-warm-white">
      {/* Mobile fallback image */}
      <motion.div style={{ y }} className="absolute inset-0 md:hidden">
        <img
          src="https://romanija.rs/wp-content/uploads/2025/07/romanija-ambijent-1.webp"
          alt="Restoran Romanija"
          className="w-full h-[120%] object-cover"
        />
      </motion.div>

      {/* Desktop YouTube background video */}
      <div className="absolute inset-0 hidden md:block overflow-hidden pointer-events-none">
        <iframe
          src="https://www.youtube.com/embed/_T6XaU9bqQ0?autoplay=1&mute=1&loop=1&playlist=_T6XaU9bqQ0&controls=0&showinfo=0&rel=0&iv_load_policy=3&modestbranding=1&playsinline=1"
          title="Restoran Romanija"
          allow="autoplay; encrypted-media"
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200vw] h-[200vh] md:w-[200%] md:h-[200%] pointer-events-none border-0"
        />
      </div>

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/45" />
      <div className="absolute inset-0 bg-gradient-to-b from-dark/40 via-transparent to-dark/80" />
      <div className="absolute inset-0 grain" />

      <div className="relative h-full flex flex-col items-center justify-center text-center px-6">
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.2, delay: 0, ease: easing }}
          className="h-px w-40 bg-gold origin-left mb-8"
        />
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.05, ease: easing }}
          className="font-display italic text-gold tracking-[0.32em] uppercase text-xs sm:text-sm mb-8"
        >
          Restoran · Ketering · Sala za događaje
        </motion.p>

        <h1 className="font-display text-warm-white text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-[1.05] max-w-5xl">
          {heroWords.map((w, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.1, delay: 0.1 + i * 0.09, ease: easing }}
              className="inline-block mr-3"
            >
              {i === heroWords.length - 1 ? <em className="text-gold-light">{w}</em> : w}
            </motion.span>
          ))}
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.35, ease: easing }}
          className="mt-12 flex flex-col sm:flex-row items-center gap-6"
        >
          <Link
            to="/kontakt"
            className="border border-gold text-gold px-9 py-4 rounded-full tracking-[0.22em] uppercase text-xs hover:bg-gold hover:text-dark transition-colors"
          >
            Rezervišite mesto
          </Link>
          <Link
            to="/meni"
            className="text-warm-white tracking-[0.22em] uppercase text-xs border-b border-warm-white/40 pb-1 hover:border-gold hover:text-gold transition-colors"
          >
            Pogledajte meni
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="absolute bottom-10"
        >
          <motion.div animate={{ y: [0, 10, 0] }} transition={{ duration: 2.4, repeat: Infinity }}>
            <ArrowDown size={20} className="text-gold" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="bg-warm-white py-28 lg:py-40">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 grid md:grid-cols-2 gap-16 items-center">
        <Reveal>
          <div className="relative aspect-[4/5] overflow-hidden">
            <img
              src="https://romanija.rs/wp-content/uploads/2025/07/romanija-ambijent-1.webp"
              alt="Restoran Romanija ambijent"
              className="w-full h-full object-cover"
            />
            <div className="absolute -bottom-6 -right-6 hidden md:block w-40 h-40 border border-gold" />
          </div>
        </Reveal>
        <Reveal delay={0.15}>
          <p className="label-gold mb-6">O nama</p>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl leading-[1.08] text-dark">
            Kvalitet koji ne <em className="text-gold">poznaje</em> kompromis.
          </h2>
          <p className="mt-8 text-muted-warm text-base lg:text-lg leading-[1.85] max-w-xl">
            Poznati smo po kvalitetnoj hrani, toploj atmosferi i prilagodljivosti svakoj prilici –
            bilo da uživate u obroku u našem restoranu, naručujete ketering ili organizujete
            svečanost u sali do 350 gostiju. Sa pažnjom prema detaljima i ljubavlju prema dobrom
            ukusu, Romanija je izbor koji se pamti. Meso iz naše privatne mesare koja posluje od
            1999. godine nadaleko čuvene po kvalitetu.
          </p>
          <Link
            to="/o-nama"
            className="mt-10 inline-flex items-center gap-3 text-gold tracking-[0.22em] uppercase text-xs border-b border-gold pb-1 hover:gap-5 transition-all"
          >
            Više o nama <ArrowRight size={14} />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

function Services() {
  const cards = [
    {
      n: "01",
      title: "Restoran",
      text: "Uživajte u vrhunskim specijalitetima uz opuštajući zvuk fontane u našoj bašti – idealno mesto za beg od svakodnevice.",
      img: "https://romanija.rs/wp-content/uploads/2025/05/restoran-romanija-2.webp",
      cta: "Rezerviši",
      to: "/kontakt",
      large: true,
    },
    {
      n: "02",
      title: "Ketering",
      text: "Ukusi koji stižu tamo gde vi želite – za svaku priliku.",
      img: "https://romanija.rs/wp-content/uploads/2025/05/restoran-ketering-hala-za-proslave-romanija-20.webp",
      cta: "Saznaj više",
      to: "/ketering",
    },
    {
      n: "03",
      title: "Sala za proslave",
      text: "Elegantna sala kapaciteta do 350 gostiju – svadbe, proslave, seminari.",
      img: "https://romanija.rs/wp-content/uploads/2025/05/restoran-ketering-hala-za-proslave-romanija-31.webp",
      cta: "Rezerviši",
      to: "/sala-za-dogadjaje",
    },
  ];

  return (
    <section className="bg-cream py-28 lg:py-36">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
            <div>
              <p className="label-gold mb-4">Šta nudimo</p>
              <h2 className="font-display text-4xl md:text-5xl lg:text-6xl leading-[1.08] text-dark max-w-2xl">
                Tri iskustva, jedna <em className="text-gold">posvećenost</em>.
              </h2>
            </div>
          </div>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          <Reveal>
            <ServiceCard {...cards[0]} className="h-[560px] md:h-[760px]" />
          </Reveal>
          <div className="grid grid-rows-2 gap-6 lg:gap-8">
            <Reveal delay={0.1}>
              <ServiceCard {...cards[1]} className="h-[270px] md:h-[365px]" />
            </Reveal>
            <Reveal delay={0.2}>
              <ServiceCard {...cards[2]} className="h-[270px] md:h-[365px]" />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

function ServiceCard({
  n,
  title,
  text,
  img,
  cta,
  to,
  className = "",
}: {
  n: string;
  title: string;
  text: string;
  img: string;
  cta: string;
  to: string;
  className?: string;
}) {
  return (
    <Link
      to={to}
      className={`group relative block overflow-hidden rounded-lg ${className}`}
    >
      <img
        src={img}
        alt={title}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-dark/95 via-dark/45 to-dark/10 transition-opacity duration-500 group-hover:from-dark/95 group-hover:via-dark/70" />
      <div className="relative h-full flex flex-col justify-end p-8 lg:p-10 text-warm-white">
        <span className="font-display italic text-gold text-sm tracking-[0.3em] mb-3">{n}</span>
        <h3 className="font-display text-3xl lg:text-5xl mb-3">{title}</h3>
        <p className="text-sm lg:text-base text-cream/80 max-w-md leading-relaxed mb-5">{text}</p>
        <span className="inline-flex items-center gap-2 text-gold tracking-[0.22em] uppercase text-xs">
          {cta} <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}

function Stats() {
  const stats = [
    { n: 25, suffix: "+", label: "Godina poslovanja" },
    { n: 1250, suffix: "+", label: "Pozitivnih recenzija" },
    { n: 300000, suffix: "+", label: "Posluženih gostiju" },
    { n: 350, suffix: "", label: "Gostiju u sali" },
  ];
  return (
    <section className="relative bg-dark text-cream grain py-28">
      <div className="relative max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-gold/20">
          {stats.map((s, i) => (
            <Reveal key={i} delay={i * 0.1}>
              <div className="text-center px-4 py-10 lg:py-4">
                <div className="font-display text-gold text-5xl md:text-6xl lg:text-7xl">
                  <Counter to={s.n} suffix={s.suffix} />
                </div>
                <p className="mt-4 text-cream/70 tracking-[0.22em] uppercase text-xs">{s.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Dishes() {
  return (
    <section className="bg-warm-white py-28 lg:py-36">
      <div className="max-w-[1500px] mx-auto px-6 lg:px-12">
        <Reveal>
          <div className="text-center mb-20">
            <p className="label-gold mb-4">Naši specijaliteti</p>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-dark max-w-3xl mx-auto leading-[1.08]">
              Ukus koji se pamti, <em className="text-gold">priča</em> koja traje
            </h2>
          </div>
        </Reveal>

        <div className="flex md:grid md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 overflow-x-auto md:overflow-visible pb-4 -mx-6 px-6 md:mx-0 md:px-0 snap-x snap-mandatory">
          {dishes.map((d, i) => (
            <Reveal key={d.name} delay={i * 0.1}>
              <article className="group relative bg-cream min-w-[280px] md:min-w-0 snap-start overflow-hidden transition-transform duration-500 hover:-translate-y-2 border-b-2 border-transparent hover:border-gold">
                <div className="aspect-[4/5] overflow-hidden">
                  <img
                    src={d.img}
                    alt={d.name}
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-display text-2xl lg:text-3xl text-dark mb-3">{d.name}</h3>
                  <p className="text-sm text-muted-warm leading-relaxed">{d.desc}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="text-center mt-16">
          <Link
            to="/meni"
            className="inline-flex items-center gap-3 border border-gold text-gold px-9 py-4 rounded-full tracking-[0.22em] uppercase text-xs hover:bg-gold hover:text-dark transition-colors"
          >
            Pogledajte kompletan meni <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section className="bg-cream py-28 lg:py-36">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <Reveal>
          <div className="text-center mb-20">
            <p className="label-gold mb-4">Reči gostiju</p>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-dark">
              Što kažu <em className="text-gold">naši gosti</em>
            </h2>
          </div>
        </Reveal>
        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {reviews.map((r, i) => (
            <Reveal key={i} delay={i * 0.12}>
              <figure className="relative bg-warm-white p-10 h-full flex flex-col">
                <span className="font-display italic text-gold text-7xl leading-none mb-2">"</span>
                <blockquote className="font-display text-xl lg:text-2xl text-dark leading-snug flex-1">
                  {r.quote}
                </blockquote>
                <div className="flex gap-1 text-gold mt-6">
                  {Array.from({ length: 5 }).map((_, k) => (
                    <Star key={k} size={14} fill="currentColor" />
                  ))}
                </div>
                <figcaption className="mt-4 text-xs tracking-[0.22em] uppercase text-muted-warm">
                  — {r.name} · {r.role}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function GalleryPreview() {
  return (
    <section className="bg-warm-white py-28 lg:py-36">
      <div className="max-w-[1500px] mx-auto px-6 lg:px-12">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
            <div>
              <p className="label-gold mb-4">Galerija</p>
              <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-dark">
                Elegantan <em className="text-gold">doživljaj</em>
              </h2>
            </div>
            <Link
              to="/galerija"
              className="inline-flex items-center gap-3 text-gold tracking-[0.22em] uppercase text-xs border-b border-gold pb-1 hover:gap-5 transition-all self-start"
            >
              Pogledajte galeriju <ArrowRight size={14} />
            </Link>
          </div>
        </Reveal>
        <div className="grid grid-cols-2 md:grid-cols-4 grid-rows-2 gap-3 md:gap-4 [grid-auto-flow:dense]">
          {galleryImgs.map((src, i) => {
            const span =
              i === 0
                ? "md:col-span-2 md:row-span-2"
                : i === 3
                ? "md:col-span-2"
                : "";
            return (
              <Reveal key={src} delay={i * 0.06} className={span}>
                <div className="group relative overflow-hidden h-full min-h-[220px]">
                  <img
                    src={src}
                    alt=""
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-dark/0 group-hover:bg-dark/55 transition-colors flex items-center justify-center">
                    <Plus
                      size={36}
                      className="text-warm-white opacity-0 group-hover:opacity-100 transition-opacity"
                    />
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ReservationCTA() {
  return (
    <section className="relative bg-dark text-cream grain overflow-hidden py-32 lg:py-40">
      <motion.div
        animate={{ scale: [1, 1.15, 1], opacity: [0.4, 0.7, 0.4] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-40 left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(184,151,90,0.18) 0%, rgba(184,151,90,0) 70%)",
        }}
      />
      <div className="relative max-w-3xl mx-auto px-6 text-center">
        <Reveal>
          <p className="label-gold mb-6">Rezervacija</p>
          <h2 className="font-display text-4xl md:text-6xl lg:text-7xl leading-[1.05] text-warm-white">
            Rezervišite svoje <em className="text-gold-light">mesto</em>
          </h2>
          <p className="mt-8 text-cream/75 text-base lg:text-lg leading-relaxed max-w-xl mx-auto">
            Da li Vas interesuje ketering servis, restoran ili sala za događaje? Kontaktirajte nas i
            rezervišite na vreme.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-cream/85">
            <span className="flex items-center gap-2"><Phone size={14} className="text-gold" />+381 11 8441649</span>
            <span className="flex items-center gap-2"><Phone size={14} className="text-gold" />+381 62 575 665</span>
            <span className="flex items-center gap-2"><Phone size={14} className="text-gold" />+381 63 575 665</span>
            <span className="flex items-center gap-2"><Mail size={14} className="text-gold" />office@romanija.rs</span>
          </div>

          <Link
            to="/kontakt"
            className="mt-12 inline-block bg-gold text-dark px-10 py-4 rounded-full tracking-[0.22em] uppercase text-xs hover:bg-gold-light transition-colors"
          >
            Rezervišite
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

function ContactStrip() {
  const items = [
    { icon: MapPin, label: "Adresa", text: "Jakovački Kormadin 7, Јаково 11271" },
    { icon: Phone, label: "Telefon", text: "+381 11 8441649\n+381 62 575 665\n+381 63 575 665" },
    { icon: Mail, label: "Email", text: "office@romanija.rs" },
    { icon: Clock, label: "Radno vreme", text: "Pon – Ned\n10:00 – 24:00" },
  ];
  return (
    <section className="bg-cream py-20">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 grid grid-cols-2 md:grid-cols-4 gap-10">
        {items.map((it, i) => (
          <Reveal key={i} delay={i * 0.08}>
            <div>
              <it.icon size={20} className="text-gold mb-4" />
              <p className="label-gold mb-2">{it.label}</p>
              <p className="text-sm text-dark whitespace-pre-line leading-relaxed">{it.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Index() {
  return (
    <SiteLayout>
      <Hero />
      <Marquee />
      <About />
      <Services />
      <Stats />
      <Dishes />
      <Testimonials />
      <GalleryPreview />
      <ReservationCTA />
      <ContactStrip />
    </SiteLayout>
  );
}
