import React from "react";
import { BUSINESS } from "@/data";
import { MapPin, Phone, Mail } from "lucide-react";

export const Footer = () => {
  return (
    <footer data-testid="site-footer" className="bg-obsidian-900 border-t border-white/10 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-12 pb-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="font-serif text-2xl text-bone-100">Unoa</span>
              <span className="font-serif text-2xl text-wood-light">Proyectos</span>
            </div>
            <p className="text-neutral-400 text-sm leading-relaxed max-w-xs">
              Instalación premium de deck, lambrin, paneles y pisos SPC en todo México.
              Elegancia y durabilidad garantizada.
            </p>
          </div>

          <div>
            <h4 className="text-bone-100 font-medium mb-4">Contacto</h4>
            <ul className="space-y-3 text-sm text-neutral-400">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-wood-light mt-0.5 flex-shrink-0" />
                <span>{BUSINESS.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} className="text-wood-light flex-shrink-0" />
                <a href={`tel:${BUSINESS.phoneRaw}`} className="hover:text-wood-light">{BUSINESS.phone}</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={16} className="text-wood-light flex-shrink-0" />
                <a href={`mailto:${BUSINESS.email}`} className="hover:text-wood-light">{BUSINESS.email}</a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-bone-100 font-medium mb-4">Navegación</h4>
            <ul className="space-y-3 text-sm text-neutral-400">
              <li><a href="#servicios" className="hover:text-wood-light">Servicios</a></li>
              <li><a href="#portafolio" className="hover:text-wood-light">Portafolio</a></li>
              <li><a href="#nosotros" className="hover:text-wood-light">Nosotros</a></li>
              <li><a href="#testimonios" className="hover:text-wood-light">Testimonios</a></li>
              <li><a href="#contacto" className="hover:text-wood-light">Contacto</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 text-center text-xs text-neutral-500">
          © {new Date().getFullYear()} {BUSINESS.name}. Todos los derechos reservados.
        </div>
      </div>
    </footer>
  );
};
