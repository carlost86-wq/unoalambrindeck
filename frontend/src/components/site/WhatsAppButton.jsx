import React from "react";
import { MessageCircle } from "lucide-react";
import { BUSINESS } from "@/data";

export const WhatsAppButton = () => {
  const msg = encodeURIComponent("Hola, me interesa cotizar un servicio de instalación.");
  return (
    <a
      href={`https://wa.me/${BUSINESS.whatsapp}?text=${msg}`}
      target="_blank"
      rel="noopener noreferrer"
      data-testid="whatsapp-float-button"
      className="fixed bottom-6 right-6 z-50 bg-[#25D366] hover:bg-[#20BD5A] text-white rounded-full px-5 py-3.5 flex items-center gap-2 shadow-lg shadow-[#25D366]/30 transition-all duration-300 hover:scale-105"
    >
      <MessageCircle size={22} />
      <span className="hidden sm:inline font-medium">WhatsApp</span>
    </a>
  );
};
