import React, { useState } from "react";
import { motion } from "framer-motion";
import axios from "axios";
import { toast } from "sonner";
import { MapPin, Phone, Mail, Clock, Loader2, Send } from "lucide-react";
import { BUSINESS, SERVICES } from "@/data";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

export const Contact = () => {
  const [form, setForm] = useState({ nombre: "", telefono: "", email: "", servicio: "", mensaje: "" });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.nombre || !form.telefono || !form.email || !form.mensaje) {
      toast.error("Por favor completa los campos requeridos.");
      return;
    }
    setLoading(true);
    try {
      await axios.post(`${API}/contact`, form);
      toast.success("¡Gracias! Recibimos tu solicitud, te contactaremos muy pronto.");
      setForm({ nombre: "", telefono: "", email: "", servicio: "", mensaje: "" });
    } catch (err) {
      toast.error("Ocurrió un error al enviar. Intenta de nuevo o escríbenos por WhatsApp.");
    } finally {
      setLoading(false);
    }
  };

  const inputCls =
    "w-full bg-black/50 border border-white/10 text-white px-4 h-12 focus:outline-none focus:ring-1 focus:ring-wood-base focus:border-wood-base transition-colors placeholder:text-neutral-500";

  return (
    <section id="contacto" data-testid="contact-section" className="py-20 lg:py-32 bg-obsidian-800 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-14">
          {/* Info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-xs uppercase tracking-[0.25em] text-wood-light font-semibold">Contacto</span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-bone-100 mt-4 tracking-tight">
              Solicita tu cotización sin costo
            </h2>
            <p className="text-neutral-400 mt-5 leading-relaxed max-w-md">
              Cuéntanos sobre tu proyecto y un asesor te contactará con una propuesta a la medida.
              Atendemos en todo México.
            </p>

            <div className="space-y-5 mt-10">
              <div className="flex items-start gap-4" data-testid="contact-address">
                <div className="w-11 h-11 bg-obsidian-700 border border-white/5 flex items-center justify-center flex-shrink-0">
                  <MapPin size={20} className="text-wood-light" />
                </div>
                <div>
                  <div className="text-bone-100 font-medium">Oficinas</div>
                  <div className="text-sm text-neutral-400">{BUSINESS.address}</div>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 bg-obsidian-700 border border-white/5 flex items-center justify-center flex-shrink-0">
                  <Phone size={20} className="text-wood-light" />
                </div>
                <div>
                  <div className="text-bone-100 font-medium">Teléfono / WhatsApp</div>
                  <a href={`tel:${BUSINESS.phoneRaw}`} className="text-sm text-neutral-400 hover:text-wood-light">{BUSINESS.phone}</a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 bg-obsidian-700 border border-white/5 flex items-center justify-center flex-shrink-0">
                  <Mail size={20} className="text-wood-light" />
                </div>
                <div>
                  <div className="text-bone-100 font-medium">Correo</div>
                  <a href={`mailto:${BUSINESS.email}`} className="text-sm text-neutral-400 hover:text-wood-light">{BUSINESS.email}</a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 bg-obsidian-700 border border-white/5 flex items-center justify-center flex-shrink-0">
                  <Clock size={20} className="text-wood-light" />
                </div>
                <div>
                  <div className="text-bone-100 font-medium">Horario</div>
                  <div className="text-sm text-neutral-400">{BUSINESS.hours}</div>
                </div>
              </div>
            </div>

            <div className="mt-8 border border-white/10 overflow-hidden h-56">
              <iframe
                title="Ubicación"
                src={`https://maps.google.com/maps?q=${encodeURIComponent(BUSINESS.mapsQuery)}&output=embed`}
                className="w-full h-full grayscale-[0.3]"
                loading="lazy"
              />
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="bg-obsidian-900 border border-white/5 p-8 lg:p-10"
          >
            <form onSubmit={handleSubmit} className="space-y-5" data-testid="contact-form">
              <div>
                <label className="text-sm text-neutral-300 mb-2 block">Nombre completo *</label>
                <input name="nombre" value={form.nombre} onChange={handleChange} data-testid="input-nombre"
                  className={inputCls} placeholder="Tu nombre" />
              </div>
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="text-sm text-neutral-300 mb-2 block">Teléfono *</label>
                  <input name="telefono" value={form.telefono} onChange={handleChange} data-testid="input-telefono"
                    className={inputCls} placeholder="81 1234 5678" />
                </div>
                <div>
                  <label className="text-sm text-neutral-300 mb-2 block">Correo *</label>
                  <input name="email" type="email" value={form.email} onChange={handleChange} data-testid="input-email"
                    className={inputCls} placeholder="tu@correo.com" />
                </div>
              </div>
              <div>
                <label className="text-sm text-neutral-300 mb-2 block">Servicio de interés</label>
                <select name="servicio" value={form.servicio} onChange={handleChange} data-testid="input-servicio"
                  className={`${inputCls} cursor-pointer`}>
                  <option value="">Selecciona una opción</option>
                  {SERVICES.map((s) => (
                    <option key={s.id} value={s.title}>{s.title}</option>
                  ))}
                  <option value="Otro">Otro</option>
                </select>
              </div>
              <div>
                <label className="text-sm text-neutral-300 mb-2 block">Mensaje *</label>
                <textarea name="mensaje" value={form.mensaje} onChange={handleChange} data-testid="input-mensaje"
                  rows={4} className={`${inputCls} h-auto py-3 resize-none`} placeholder="Cuéntanos sobre tu proyecto..." />
              </div>
              <button
                type="submit"
                disabled={loading}
                data-testid="contact-submit-button"
                className="w-full bg-wood-base hover:bg-wood-light text-white px-8 py-4 flex items-center justify-center gap-2 transition-colors duration-300 disabled:opacity-60"
              >
                {loading ? <Loader2 size={18} className="animate-spin" /> : <Send size={18} />}
                {loading ? "Enviando..." : "Enviar solicitud"}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
