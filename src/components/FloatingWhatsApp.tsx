import { MessageCircle } from "lucide-react";
import { WHATSAPP_DEFAULT_URL } from "@/lib/site-data";

export function FloatingWhatsApp() {
  return (
    <aside
      aria-label="Atendimento rápido pelo WhatsApp"
      className="fixed bottom-5 right-5 z-40"
    >
      <a
        href={WHATSAPP_DEFAULT_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Agendar consulta pelo WhatsApp"
        className="group relative inline-flex items-center justify-center min-h-[48px] min-w-[48px] sm:px-5 rounded-full bg-[#141D18]/95 hover:bg-[#1B2720] text-[#F4F1EA] border border-[#C79B6D]/55 shadow-lg shadow-black/35 backdrop-blur-md transition-transform duration-200 hover:-translate-y-0.5 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C79B6D]"
      >
        <span
          className="absolute -top-0.5 -right-0.5 flex h-2.5 w-2.5"
          aria-hidden="true"
        >
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#C79B6D] opacity-75" />
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#C79B6D]" />
        </span>

        <MessageCircle
          className="w-5 h-5 text-[#C79B6D] stroke-[1.8] sm:mr-2.5"
          aria-hidden="true"
        />
        <span className="hidden sm:inline text-[11px] font-medium tracking-[0.16em] uppercase">
          WhatsApp
        </span>
      </a>
    </aside>
  );
}
