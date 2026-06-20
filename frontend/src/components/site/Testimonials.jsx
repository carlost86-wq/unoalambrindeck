import React from "react";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { TESTIMONIALS } from "@/data";

export const Testimonials = () => {
  return (
    <section id="testimonios" data-testid="testimonials-section" className="py-20 lg:py-32 bg-obsidian-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-[0.25em] text-wood-light font-semibold">
            Testimonios
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-bone-100 mt-4 tracking-tight">
            Lo que dicen nuestros clientes
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={i}
              data-testid={`testimonial-${i}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: (i % 2) * 0.1 }}
              className="relative bg-obsidian-900 border border-white/5 p-8 hover:border-wood-base/40 transition-all duration-300"
            >
              <Quote size={40} className="text-wood-base/30 absolute top-6 right-6" />
              <div className="flex gap-1 mb-5">
                {Array.from({ length: t.rating }).map((_, s) => (
                  <Star key={s} size={16} className="fill-wood-light text-wood-light" />
                ))}
              </div>
              <p className="text-neutral-300 leading-relaxed italic">"{t.text}"</p>
              <div className="mt-6 pt-6 border-t border-white/5">
                <div className="font-serif text-lg text-bone-100">{t.name}</div>
                <div className="text-sm text-wood-light">{t.role}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
