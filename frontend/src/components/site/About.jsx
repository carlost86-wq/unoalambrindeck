import React from "react";
import { motion } from "framer-motion";
import { ShieldCheck, Hammer, Truck, Award } from "lucide-react";

const POINTS = [
  { icon: Award, title: "Materiales premium", desc: "Seleccionamos productos de alta gama con garantía de durabilidad y resistencia." },
  { icon: Hammer, title: "Instalación profesional", desc: "Equipo certificado con años de experiencia en cada tipo de superficie." },
  { icon: Truck, title: "Cobertura nacional", desc: "Llegamos a todo México con logística confiable y tiempos cumplidos." },
  { icon: ShieldCheck, title: "Garantía total", desc: "Respaldamos cada instalación con garantía y servicio post-venta." },
];

export const About = () => {
  return (
    <section id="nosotros" data-testid="about-section" className="py-20 lg:py-32 bg-obsidian-900 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <img
              src="https://images.unsplash.com/photo-1741288341276-8d0d96178562?crop=entropy&cs=srgb&fm=jpg&q=85&w=1200"
              alt="Casa con deck instalado"
              className="w-full h-[520px] object-cover"
            />
            <div className="absolute -bottom-8 -right-4 lg:-right-8 bg-wood-base p-8 max-w-xs hidden sm:block">
              <div className="font-serif text-4xl text-white">+12</div>
              <div className="text-white/80 text-sm mt-1">años transformando espacios con madera y diseño</div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="text-xs uppercase tracking-[0.25em] text-wood-light font-semibold">
              ¿Por qué elegirnos?
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-bone-100 mt-4 tracking-tight">
              Elegancia y precisión en cada instalación
            </h2>
            <p className="text-neutral-400 mt-5 leading-relaxed">
              En Unoa Proyectos combinamos los mejores materiales con un equipo de instaladores
              experto. Cuidamos cada detalle para que tu espacio luzca impecable, dentro y fuera.
            </p>

            <div className="grid sm:grid-cols-2 gap-6 mt-10">
              {POINTS.map((p) => (
                <div key={p.title} data-testid={`about-point-${p.title}`} className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-obsidian-700 border border-white/5 flex items-center justify-center">
                    <p.icon size={22} className="text-wood-light" />
                  </div>
                  <div>
                    <h3 className="text-bone-100 font-medium">{p.title}</h3>
                    <p className="text-sm text-neutral-400 mt-1 leading-relaxed">{p.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
