import React from "react";
import { motion } from "framer-motion";
import { PORTFOLIO } from "@/data";

export const Portfolio = () => {
  return (
    <section id="portafolio" data-testid="portfolio-section" className="py-20 lg:py-32 bg-obsidian-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <span className="text-xs uppercase tracking-[0.25em] text-wood-light font-semibold">
              Portafolio
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-bone-100 mt-4 tracking-tight">
              Instalaciones que hablan por sí solas
            </h2>
          </div>
          <p className="text-neutral-400 max-w-sm leading-relaxed">
            Cada proyecto refleja nuestro compromiso con la calidad, el detalle y la elegancia.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 auto-rows-[220px] gap-5">
          {PORTFOLIO.map((p, i) => (
            <motion.div
              key={i}
              data-testid={`portfolio-item-${i}`}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5 }}
              className={`group relative overflow-hidden cursor-pointer ${p.span || "lg:col-span-4"}`}
            >
              <img
                src={p.img}
                alt={p.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all duration-500" />
              <div className="absolute bottom-0 left-0 p-6 translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                <span className="text-xs uppercase tracking-[0.2em] text-wood-light font-semibold">{p.cat}</span>
                <h3 className="font-serif text-xl text-bone-100 mt-1">{p.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
