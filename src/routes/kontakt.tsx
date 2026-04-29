import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { MapPin, Phone, Mail, Clock, Loader2, Check } from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/kontakt")({
  component: ContactPage,
  head: () => ({
    meta: [
      { title: "Kontakt | Restoran Romanija" },
      { name: "description", content: "Kontakt — Jakovački Kormadin 7, Јаково 11271. Rezervacije za restoran, ketering i salu za događaje." },
    ],
  }),
});

function ContactPage() {
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSent(true);
    }, 1200);
  };

  return (
    <SiteLayout>
      <section className="bg-dark text-cream grain relative pt-40 pb-24">
        <div className="relative max-w-[1300px] mx-auto px-6 lg:px-12 text-center">
          <Reveal>
            <p className="label-gold mb-5">Kontakt</p>
            <h1 className="font-display text-5xl md:text-7xl text-warm-white leading-[1.05]">
              Razgovarajmo o vašem <em className="text-gold-light">događaju</em>
            </h1>
          </Reveal>
        </div>
      </section>

      <section className="bg-warm-white py-24">
        <div className="max-w-[1300px] mx-auto px-6 lg:px-12 grid md:grid-cols-2 gap-16">
          {/* Left — info + map */}
          <Reveal>
            <div className="space-y-8">
              <InfoRow icon={MapPin} label="Adresa" text="Jakovački Kormadin 7, Јаково 11271" />
              <InfoRow
                icon={Phone}
                label="Telefon"
                text={"+381 11 8441649\n+381 62 575 665\n+381 63 575 665"}
              />
              <InfoRow icon={Mail} label="Email" text="office@romanija.rs" />
              <InfoRow icon={Clock} label="Radno vreme" text={"Pon – Ned\n10:00 – 24:00"} />

              <div className="aspect-[4/3] overflow-hidden border border-gold/15 mt-10">
                <iframe
                  title="Mapa"
                  src="https://www.google.com/maps?q=Jakova%C4%8Dki+Kormadin+7,+Jakovo+11271&output=embed"
                  className="w-full h-full grayscale"
                  loading="lazy"
                />
              </div>
            </div>
          </Reveal>

          {/* Right — form */}
          <Reveal delay={0.15}>
            <div className="bg-cream p-8 lg:p-12">
              <p className="label-gold mb-4">Pošaljite poruku</p>
              <h2 className="font-display text-3xl md:text-4xl text-dark mb-8">
                Odgovaramo u <em className="text-gold">najkraćem</em> mogućem roku.
              </h2>

              {sent ? (
                <div className="flex flex-col items-center text-center py-16">
                  <div className="w-14 h-14 rounded-full border border-gold flex items-center justify-center mb-4">
                    <Check className="text-gold" />
                  </div>
                  <p className="font-display text-2xl text-dark">Hvala vam!</p>
                  <p className="text-muted-warm mt-2 text-sm">Vaša poruka je poslata. Kontaktiraćemo vas uskoro.</p>
                </div>
              ) : (
                <form onSubmit={onSubmit} className="space-y-6">
                  <Field label="Ime i prezime" name="name" required />
                  <Field label="Email" name="email" type="email" required />
                  <Field label="Telefon" name="phone" />
                  <div>
                    <label className="block text-xs tracking-[0.2em] uppercase text-muted-warm mb-2">
                      Usluga
                    </label>
                    <select
                      name="service"
                      className="w-full bg-transparent border-b border-dark/20 py-3 focus:outline-none focus:border-gold transition-colors"
                      defaultValue=""
                    >
                      <option value="" disabled>
                        Odaberite uslugu
                      </option>
                      <option>Restoran</option>
                      <option>Ketering</option>
                      <option>Sala za događaje</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs tracking-[0.2em] uppercase text-muted-warm mb-2">
                      Poruka
                    </label>
                    <textarea
                      name="message"
                      rows={5}
                      className="w-full bg-transparent border-b border-dark/20 py-3 focus:outline-none focus:border-gold transition-colors resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={loading}
                    className="inline-flex items-center justify-center gap-2 bg-dark text-warm-white px-10 py-4 rounded-full tracking-[0.22em] uppercase text-xs hover:bg-gold hover:text-dark transition-colors disabled:opacity-60"
                  >
                    {loading && <Loader2 size={14} className="animate-spin" />}
                    {loading ? "Slanje..." : "Pošalji"}
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </section>
    </SiteLayout>
  );
}

function InfoRow({
  icon: Icon,
  label,
  text,
}: {
  icon: React.ComponentType<{ size?: number; className?: string }>;
  label: string;
  text: string;
}) {
  return (
    <div className="flex gap-5">
      <Icon size={20} className="text-gold mt-1 shrink-0" />
      <div>
        <p className="label-gold mb-1">{label}</p>
        <p className="text-dark whitespace-pre-line leading-relaxed">{text}</p>
      </div>
    </div>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="block text-xs tracking-[0.2em] uppercase text-muted-warm mb-2">
        {label}
        {required && <span className="text-gold"> *</span>}
      </label>
      <input
        name={name}
        type={type}
        required={required}
        className="w-full bg-transparent border-b border-dark/20 py-3 focus:outline-none focus:border-gold transition-colors"
      />
    </div>
  );
}