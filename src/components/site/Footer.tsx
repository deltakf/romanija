import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, MapPin, Phone, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative bg-dark text-cream grain overflow-hidden">
      <div className="relative max-w-[1400px] mx-auto px-6 lg:px-12 py-20">
        <div className="text-center mb-16">
          <div className="font-display text-warm-white text-3xl tracking-[0.5em]">ROMANIJA</div>
          <p className="mt-3 font-display italic text-gold tracking-[0.25em] uppercase text-xs">
            Restoran · Ketering · Sala za događaje
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-12 border-t border-gold/20 pt-14">
          <div>
            <h4 className="label-gold mb-5">Navigacija</h4>
            <ul className="space-y-3 text-sm text-cream/80">
              {[
                ["/", "Početna"],
                ["/meni", "Meni"],
                ["/sala-za-dogadjaje", "Sala za događaje"],
                ["/ketering", "Ketering"],
                ["/galerija", "Galerija"],
                ["/kontakt", "Kontakt"],
              ].map(([to, label]) => (
                <li key={label}>
                  <Link to={to} className="hover:text-gold transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="label-gold mb-5">Kontakt</h4>
            <ul className="space-y-3 text-sm text-cream/80">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-gold mt-0.5 shrink-0" />
                Jakovački Kormadin 7, Јаково 11271
              </li>
              <li className="flex items-start gap-3">
                <Phone size={16} className="text-gold mt-0.5 shrink-0" />
                <span>
                  +381 11 8441649<br />
                  +381 62 575 665<br />
                  +381 63 575 665
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Mail size={16} className="text-gold mt-0.5 shrink-0" />
                office@romanija.rs
              </li>
            </ul>
          </div>

          <div>
            <h4 className="label-gold mb-5">Rezervišite već danas</h4>
            <p className="text-sm text-cream/70 leading-relaxed mb-6">
              Obezbedite svoje mesto za nezaboravan doživljaj — restoran, ketering ili svečana sala.
            </p>
            <Link
              to="/kontakt"
              className="inline-block bg-gold text-dark px-7 py-3 rounded-full tracking-[0.2em] uppercase text-xs font-medium hover:bg-gold-light transition-colors"
            >
              Rezervišite
            </Link>
            <div className="flex gap-4 mt-8">
              <a href="#" aria-label="Facebook" className="text-cream/70 hover:text-gold transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" aria-label="Instagram" className="text-cream/70 hover:text-gold transition-colors">
                <Instagram size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-gold/15 flex flex-col md:flex-row justify-between gap-4 text-xs text-cream/50">
          <span>© 2025 Restoran Romanija. Sva prava zadržana.</span>
          <span>Privacy Policy</span>
        </div>
      </div>
    </footer>
  );
}