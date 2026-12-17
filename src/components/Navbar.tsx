"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";
import {
  ADDRESS,
  HOURS_LABEL,
  NAV_LINKS,
  PHONE_DISPLAY,
  WHATSAPP_DEFAULT_URL,
} from "@/lib/site-data";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) {
      document.body.style.overflow = "";
      return;
    }
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`sticky top-0 z-50 w-full transition-colors duration-300 border-b border-white/10 backdrop-blur-md ${
          scrolled ? "bg-[#0F1612]/92" : "bg-[#101713]/75"
        }`}
      >
        <div className="mx-auto flex h-16 md:h-20 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
          <a
            href="#topo"
            className="group flex flex-col justify-center py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C79B6D] rounded-sm"
          >
            <span className="font-serif text-xl md:text-2xl font-normal tracking-wide text-[#F4F1EA] leading-none">
              Gabriela Souza
            </span>
            <span className="mt-1 text-[9px] md:text-[10px] font-medium tracking-[0.24em] uppercase text-[#C79B6D] leading-none">
              NUTRICIONISTA • ITAJAÍ - SC
            </span>
          </a>

          <nav
            aria-label="Navegação principal"
            className="hidden lg:flex items-center gap-7"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="py-2 text-[11px] font-medium tracking-[0.2em] uppercase text-[#F4F1EA]/80 hover:text-[#C79B6D] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C79B6D] rounded-sm"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={WHATSAPP_DEFAULT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[44px] rounded-md bg-[#C79B6D] hover:bg-[#B58656] text-[#0F1612] text-[11px] font-semibold tracking-[0.16em] uppercase transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4F1EA]"
            >
              <span>AGENDAR CONSULTA</span>
              <ArrowRight className="w-3.5 h-3.5 stroke-[1.8]" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Abrir menu de navegação"
              aria-expanded={mobileOpen}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-md border border-white/15 bg-white/[0.04] text-[#F4F1EA] hover:border-[#C79B6D]/60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C79B6D]"
            >
              <Menu className="w-5 h-5 stroke-[1.6]" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {mobileOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Menu mobile"
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#0F1612]/98 backdrop-blur-xl px-6 py-6 text-[#F4F1EA] lg:hidden"
        >
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div className="flex flex-col">
              <span className="font-serif text-xl tracking-wide text-[#F4F1EA]">
                Gabriela Souza
              </span>
              <span className="mt-1 text-[9px] font-medium tracking-[0.24em] uppercase text-[#C79B6D]">
                NUTRICIONISTA • ITAJAÍ - SC
              </span>
            </div>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Fechar menu de navegação"
              className="inline-flex items-center justify-center w-11 h-11 rounded-md border border-white/15 bg-white/[0.04] text-[#F4F1EA] hover:border-[#C79B6D]"
            >
              <X className="w-5 h-5 stroke-[1.6]" aria-hidden="true" />
            </button>
          </div>

          <nav
            aria-label="Links do menu mobile"
            className="flex flex-col gap-2 my-auto py-8"
          >
            {NAV_LINKS.map((link, index) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-baseline gap-4 py-3 border-b border-white/10 text-[#F4F1EA] hover:text-[#C79B6D] transition-colors"
              >
                <span className="font-serif text-sm text-[#C79B6D] tabular-nums">
                  0{index + 1}
                </span>
                <span className="font-serif text-3xl font-light tracking-wide">
                  {link.label.charAt(0) + link.label.slice(1).toLowerCase()}
                </span>
              </a>
            ))}
          </nav>

          <div className="space-y-4 border-t border-white/10 pt-5">
            <a
              href={WHATSAPP_DEFAULT_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 min-h-[48px] rounded-md bg-[#C79B6D] hover:bg-[#B58656] text-[#0F1612] text-xs font-semibold tracking-[0.16em] uppercase transition-colors"
            >
              <span>AGENDAR PELO WHATSAPP</span>
              <ArrowRight className="w-4 h-4 stroke-[1.8]" aria-hidden="true" />
            </a>
            <div className="text-xs text-[#BFC6C0] space-y-1">
              <p>{HOURS_LABEL}</p>
              <p>{ADDRESS.full}</p>
              <p className="text-[#C79B6D]">{PHONE_DISPLAY}</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
