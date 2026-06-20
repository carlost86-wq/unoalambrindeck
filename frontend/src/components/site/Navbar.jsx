import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { BUSINESS } from "@/data";

const LINKS = [
  { label: "Servicios", href: "#servicios" },
  { label: "Portafolio", href: "#portafolio" },
  { label: "Nosotros", href: "#nosotros" },
  { label: "Testimonios", href: "#testimonios" },
  { label: "Contacto", href: "#contacto" },
];

export const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      data-testid="site-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "backdrop-blur-xl bg-black/70 border-b border-white/10" : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-20">
        <a href="#inicio" data-testid="logo-link" className="flex items-center gap-2">
          <span className="font-serif text-2xl text-bone-100 tracking-tight">Unoa</span>
          <span className="text-wood-light font-serif text-2xl">Proyectos</span>
        </a>

        <div className="hidden md:flex items-center gap-9">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              data-testid={`nav-${l.href.slice(1)}`}
              className="text-sm text-neutral-300 hover:text-wood-light transition-colors duration-300 tracking-wide"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contacto"
            data-testid="nav-cta"
            className="bg-wood-base hover:bg-wood-light text-white text-sm px-6 py-2.5 transition-colors duration-300"
          >
            Cotiza ahora
          </a>
        </div>

        <button
          data-testid="mobile-menu-toggle"
          className="md:hidden text-bone-100"
          onClick={() => setOpen(!open)}
          aria-label="Menú"
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </nav>

      {open && (
        <div data-testid="mobile-menu" className="md:hidden bg-black/95 border-t border-white/10 px-6 py-6 flex flex-col gap-5">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              data-testid={`mobile-nav-${l.href.slice(1)}`}
              className="text-neutral-200 hover:text-wood-light text-lg"
            >
              {l.label}
            </a>
          ))}
          <a href="#contacto" onClick={() => setOpen(false)} className="bg-wood-base text-white text-center py-3 mt-2">
            Cotiza ahora
          </a>
        </div>
      )}
    </header>
  );
};
