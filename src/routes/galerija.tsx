import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/galerija")({
  component: GalleryPage,
  head: () => ({
    meta: [
      { title: "Galerija | Restoran Romanija" },
      { name: "description", content: "Galerija fotografija — restoran, sala za proslave i naša jela." },
    ],
  }),
});

type Cat = "Sve" | "Restoran" | "Sala" | "Hrana";

const photos: { src: string; cat: Exclude<Cat, "Sve"> }[] = [
  { src: "https://romanija.rs/wp-content/uploads/2025/05/restoran-romanija-2.webp", cat: "Restoran" },
  { src: "https://romanija.rs/wp-content/uploads/2025/05/restoran-romanija.webp", cat: "Restoran" },
  { src: "https://romanija.rs/wp-content/uploads/2025/07/romanija-ambijent-1.webp", cat: "Restoran" },
  { src: "https://romanija.rs/wp-content/uploads/2025/05/restoran-ketering-hala-za-proslave-romanija-31.webp", cat: "Sala" },
  { src: "https://romanija.rs/wp-content/uploads/2025/05/restoran-ketering-hala-za-proslave-romanija-20.webp", cat: "Sala" },
  { src: "https://romanija.rs/wp-content/uploads/2025/07/romanija-hrana.webp", cat: "Hrana" },
  { src: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1400&q=80", cat: "Hrana" },
  { src: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=1400&q=80", cat: "Hrana" },
  { src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1400&q=80", cat: "Restoran" },
];

const filters: Cat[] = ["Sve", "Restoran", "Sala", "Hrana"];

function GalleryPage() {
  const [active, setActive] = useState<Cat>("Sve");
  const [open, setOpen] = useState<string | null>(null);

  const filtered = active === "Sve" ? photos : photos.filter((p) => p.cat === active);

  return (
    <SiteLayout>
      <section className="bg-dark text-cream grain relative pt-40 pb-20">
        <div className="relative max-w-[1400px] mx-auto px-6 lg:px-12 text-center">
          <Reveal>
            <p className="label-gold mb-5">Galerija</p>
            <h1 className="font-display text-5xl md:text-7xl text-warm-white leading-[1.05]">
              Elegantan <em className="text-gold-light">doživljaj</em>
            </h1>
          </Reveal>
        </div>
      </section>

      <section className="bg-warm-white py-20">
        <div className="max-w-[1500px] mx-auto px-6 lg:px-12">
          <div className="flex justify-center gap-8 mb-12 flex-wrap">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setActive(f)}
                className={`relative pb-2 text-xs tracking-[0.25em] uppercase transition-colors ${
                  active === f ? "text-gold" : "text-muted-warm hover:text-dark"
                }`}
              >
                {f}
                {active === f && (
                  <motion.div layoutId="filter-underline" className="absolute -bottom-px left-0 right-0 h-px bg-gold" />
                )}
              </button>
            ))}
          </div>

          <motion.div layout className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
            <AnimatePresence>
              {filtered.map((p, i) => (
                <motion.button
                  layout
                  key={p.src}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.45, delay: (i % 6) * 0.04 }}
                  onClick={() => setOpen(p.src)}
                  className={`group relative overflow-hidden block ${i % 5 === 0 ? "row-span-2" : ""}`}
                >
                  <img
                    src={p.src}
                    alt=""
                    className="w-full h-full min-h-[260px] object-cover transition-transform duration-1000 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-dark/0 group-hover:bg-dark/55 transition-colors" />
                </motion.button>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
            className="fixed inset-0 z-[70] bg-dark/95 backdrop-blur flex items-center justify-center p-6"
          >
            <button
              aria-label="Zatvori"
              onClick={() => setOpen(null)}
              className="absolute top-6 right-6 text-cream hover:text-gold"
            >
              <X size={28} />
            </button>
            <motion.img
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.35 }}
              src={open}
              alt=""
              className="max-h-[88vh] max-w-[92vw] object-contain"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </SiteLayout>
  );
}