import Image from "next/image";
import { ArrowRight } from "lucide-react";
import {
  ADDRESS,
  GOOGLE_MAPS_PROFILE_URL,
  HOURS_LABEL,
  NAV_LINKS,
  PHONE_DISPLAY,
  PHONE_HREF,
  WHATSAPP_DEFAULT_URL,
} from "@/lib/site-data";

export function ClosingFooter() {
  return (
    <>
      <section className="reveal-section relative overflow-hidden bg-[#0F1612] text-[#F4F1EA] py-24 md:py-32">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/closing-cta.jpg"
            alt="Ambiente sereno do consultório Gabriela Souza Nutricionista ao entardecer"
            fill
            sizes="100vw"
            className="object-cover object-center opacity-45"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#0F1612]/85 via-[#0F1612]/72 to-[#0F1612]"
          />
        </div>

        <div className="relative z-10 mx-auto max-w-3xl px-5 sm:px-8 text-center space-y-6">
          <p className="reveal-item text-[11px] font-medium tracking-[0.24em] uppercase text-[#C79B6D]">
            AGENDAMENTO • ITAJAÍ - SC
          </p>

          <h2 className="reveal-item font-serif font-light text-3xl sm:text-4xl md:text-5xl lg:text-[3.3rem] leading-[1.12] tracking-[-0.01em] text-[#F4F1EA]">
            Pronta para cuidar da sua saúde com um plano alimentar feito para a{" "}
            <em className="italic text-[#E2C29B]">sua realidade?</em>
          </h2>

          <p className="reveal-item text-sm sm:text-base text-[#D5DBD6] leading-relaxed max-w-xl mx-auto font-light">
            Atendimento presencial em Santa Regina, Itajaí – SC, de segunda a
            sexta-feira, das 09h00 às 21h00, com horário marcado.
          </p>

          <div className="reveal-item pt-2">
            <a
              href={WHATSAPP_DEFAULT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 px-7 py-4 min-h-[48px] rounded-md bg-[#C79B6D] hover:bg-[#B58656] text-[#0F1612] text-[11px] font-semibold tracking-[0.18em] uppercase transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4F1EA]"
            >
              <span>CONVERSAR PELO WHATSAPP</span>
              <ArrowRight className="w-4 h-4 stroke-[1.8]" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <footer className="bg-[#0B110E] border-t border-white/10 text-[#BFC6C0] py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/10">
            <div className="md:col-span-5 space-y-3">
              <div>
                <p className="font-serif text-2xl text-[#F4F1EA]">
                  Gabriela Souza
                </p>
                <p className="mt-1 text-[10px] font-medium tracking-[0.24em] uppercase text-[#C79B6D]">
                  NUTRICIONISTA • ITAJAÍ - SC
                </p>
              </div>
              <p className="text-sm text-[#BFC6C0] leading-relaxed max-w-sm">
                Saúde da mulher, menopausa, suporte nutricional a canetas
                emagrecedoras, saúde intestinal e emagrecimento sustentável com
                bioimpedância e análise de exames.
              </p>
            </div>

            <div className="md:col-span-3 space-y-3">
              <p className="text-[11px] font-medium tracking-[0.18em] uppercase text-[#F4F1EA]">
                Navegação
              </p>
              <ul className="space-y-2">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-xs tracking-[0.14em] uppercase text-[#BFC6C0] hover:text-[#C79B6D] transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-4 space-y-3 text-sm">
              <p className="text-[11px] font-medium tracking-[0.18em] uppercase text-[#F4F1EA]">
                Consultório
              </p>
              <p className="text-xs leading-relaxed">{ADDRESS.full}</p>
              <p className="text-xs">{HOURS_LABEL}</p>
              <div className="flex flex-wrap items-center gap-4 pt-1">
                <a
                  href={PHONE_HREF}
                  className="text-xs font-medium text-[#E2C29B] hover:text-[#C79B6D] tabular-nums transition-colors"
                >
                  {PHONE_DISPLAY}
                </a>
                <a
                  href={GOOGLE_MAPS_PROFILE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-[#BFC6C0] hover:text-[#F4F1EA] underline underline-offset-4 transition-colors"
                >
                  Google Maps
                </a>
              </div>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#8D9690]">
            <p>
              © 2026 Gabriela Souza Nutricionista. Todos os direitos
              reservados.
            </p>
            <p>Santa Regina • Itajaí – SC</p>
          </div>
        </div>
      </footer>
    </>
  );
}
