import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";

const leftLinks = [
  { to: "/", label: "Restoran" },
  { to: "/sala-za-dogadjaje", label: "Sala" },
  { to: "/ketering", label: "Ketering" },
  { to: "/meni", label: "Meni" },
] as const;

const rightLinks = [
  { to: "/galerija", label: "Galerija" },
  { to: "/o-nama", label: "O nama" },
  { to: "/kontakt", label: "Kontakt" },
] as const;

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <>
      <motion.header
        initial={false}
        animate={{
          backgroundColor: scrolled ? "rgba(13,13,13,0.92)" : "rgba(13,13,13,0)",
          backdropFilter: scrolled ? "blur(10px)" : "blur(0px)",
          borderColor: scrolled ? "rgba(184,151,90,0.18)" : "rgba(184,151,90,0)",
        }}
        transition={{ duration: 0.4 }}
        className="fixed top-0 left-0 right-0 z-50 border-b"
      >
        <div className="max-w-[1500px] mx-auto px-6 lg:px-12 h-20 grid grid-cols-2 lg:grid-cols-3 items-center">
          {/* Left links */}
          <nav className="hidden lg:flex items-center gap-8 text-[13px] tracking-[0.18em] uppercase text-cream/85">
            {leftLinks.map((l) => (
              <Link key={l.label} to={l.to} className="hover:text-gold transition-colors">
                {l.label}
              </Link>
            ))}
          </nav>

          {/* Logo */}
          <Link
            to="/"
            className="font-display text-warm-white text-2xl lg:text-[26px] tracking-[0.45em] text-left lg:text-center"
          >
            ROMANIJA
          </Link>

          {/* Right links */}
          <div className="hidden lg:flex items-center justify-end gap-8 text-[13px] tracking-[0.18em] uppercase text-cream/85">
            {rightLinks.map((l) => (
              <Link key={l.label} to={l.to} className="hover:text-gold transition-colors">
                {l.label}
              </Link>
            ))}
            <Link
              to="/kontakt"
              className="border border-gold text-gold px-5 py-2.5 rounded-full hover:bg-gold hover:text-dark transition-colors"
            >
              Rezervacija
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            aria-label="Meni"
            onClick={() => setOpen(true)}
            className="lg:hidden justify-self-end text-cream"
          >
            <Menu size={26} />
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-[60] bg-dark grain"
          >
            <div className="relative h-full flex flex-col">
              <div className="flex items-center justify-between px-6 h-20">
                <span className="font-display text-warm-white text-xl tracking-[0.4em]">ROMANIJA</span>
                <button aria-label="Zatvori" onClick={() => setOpen(false)} className="text-cream">
                  <X size={28} />
                </button>
              </div>
              <nav className="flex-1 flex flex-col items-center justify-center gap-6">
                {[...leftLinks, ...rightLinks].map((l, i) => (
                  <motion.div
                    key={l.label + i}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.15 + i * 0.07, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <Link
                      to={l.to}
                      onClick={() => setOpen(false)}
                      className="font-display italic text-cream text-4xl hover:text-gold transition-colors"
                    >
                      {l.label}
                    </Link>
                  </motion.div>
                ))}
                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7, duration: 0.6 }}
                >
                  <Link
                    to="/kontakt"
                    onClick={() => setOpen(false)}
                    className="mt-4 inline-block border border-gold text-gold px-8 py-3 rounded-full tracking-[0.2em] uppercase text-sm"
                  >
                    Rezervacija
                  </Link>
                </motion.div>
              </nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}