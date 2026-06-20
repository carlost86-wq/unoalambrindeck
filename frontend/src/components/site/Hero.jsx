import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, MapPin } from "lucide-react";
import { BUSINESS, HERO_IMAGE, STATS } from "@/data";

export const Hero = () => {
  return (
    <section id="inicio" data-testid="hero-section" className="relative min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0">
        <img src={HERO_IMAGE} alt="Instalación premium de deck" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-black/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian-900 via-transparent to-transparent" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-28 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl"
        >
          <div className="flex items-center gap-2 mb-6">
            <span className="h-px w-10 bg-wood-light" />
            <span className="text-xs uppercase tracking-[0.25em] text-wood-light font-semibold">
              Servicio en todo México
            </span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl lg:text-7xl text-bone-100 leading-[1.05] tracking-tight">
            Instalación <span className="italic text-wood-light">premium</span> de Deck y Lambrin
          </h1>

          <p className="mt-7 text-base sm:text-lg text-neutral-300 max-w-xl leading-relaxed">
            Transformamos pisos, techos, muros y fachadas con materiales de alta gama.
            Acabados elegantes, instalación profesional y durabilidad garantizada.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row gap-4">
            <a
              href="#contacto"
              data-testid="hero-cta-cotiza"
              className="group bg-wood-base hover:bg-wood-light text-white px-8 py-4 flex items-center justify-center gap-2 transition-colors duration-300"
            >
              Solicita tu cotización
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#servicios"
              data-testid="hero-cta-servicios"
              className="border border-white/25 hover:border-wood-light text-white px-8 py-4 flex items-center justify-center transition-colors duration-300"
            >
              Ver servicios
            </a>
          </div>

          <div className="mt-8 flex items-center gap-2 text-neutral-400 text-sm">
            <MapPin size={16} className="text-wood-light" />
            <span>Oficinas en Escobedo, Nuevo León</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-20 border-t border-white/10 pt-10"
        >
          {STATS.map((s) => (
            <div key={s.label} data-testid={`stat-${s.label}`}>
              <div className="font-serif text-3xl lg:text-4xl text-wood-light">{s.value}</div>
              <div className="text-xs sm:text-sm text-neutral-400 mt-1">{s.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
