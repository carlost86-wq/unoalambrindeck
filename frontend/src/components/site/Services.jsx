import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SERVICES } from "@/data";

export const Services = () => {
  return (
    <section id="servicios" data-testid="services-section" className="py-20 lg:py-32 bg-obsidian-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-16">
          <span className="text-xs uppercase tracking-[0.25em] text-wood-light font-semibold">
            Nuestros servicios
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-bone-100 mt-4 tracking-tight">
            Soluciones de instalación para cada superficie
          </h2>
          <p className="text-neutral-400 mt-5 leading-relaxed">
            Desde terrazas y fachadas hasta muros interiores. Trabajamos con los mejores
            materiales del mercado para entregar acabados que perduran.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SERVICES.map((s, i) => (
            <motion.div
              key={s.id}
              data-testid={`service-card-${s.id}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: (i % 4) * 0.1 }}
              className="group relative overflow-hidden border border-white/5 bg-obsidian-800 hover:border-wood-base/50 transition-all duration-300"
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={s.img}
                  alt={s.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian-800 via-obsidian-800/30 to-transparent" />
              </div>
              <div className="p-7">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-serif text-xl text-bone-100">{s.title}</h3>
                  <ArrowUpRight size={20} className="text-wood-light opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0 mt-1" />
                </div>
                <p className="text-sm text-neutral-400 mt-3 leading-relaxed">{s.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
