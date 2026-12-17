import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { METHOD_PILLARS, WHATSAPP_DEFAULT_URL } from "@/lib/site-data";

export function MethodSection() {
  return (
    <section
      id="metodo"
      className="reveal-section scroll-mt-20 bg-[#141D18] text-[#F4F1EA] py-20 md:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="reveal-item lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-lg border border-white/10 bg-[#0F1612]">
              <Image
                src="/images/nutri-bioimpedancia.jpg"
                alt="Ambiente acolhedor do consultório de Gabriela Souza Nutricionista com luz natural"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover contrast-[0.98] saturate-[0.92] sepia-[0.06]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0F1612]/70 via-transparent to-transparent"
              />
            </div>

            <blockquote className="border-l border-[#C79B6D]/60 pl-4 font-serif italic text-lg sm:text-xl leading-relaxed text-[#E2C29B]">
              “Aqui você aprende a comer o que seu corpo precisa e ainda tem o
              benefício de emagrecer com saúde e qualidade de vida.”
            </blockquote>
          </div>

          <div className="lg:col-span-7 space-y-8">
            <div className="reveal-item space-y-4">
              <p className="text-[11px] font-medium tracking-[0.22em] uppercase text-[#C79B6D]">
                02 — O MÉTODO
              </p>
              <h2 className="font-serif font-light text-3xl sm:text-4xl md:text-5xl leading-[1.1] tracking-[-0.01em] text-[#F4F1EA]">
                Nutrição realista, guiada pelos seus exames e pela sua rotina.
              </h2>
              <p className="text-sm sm:text-base text-[#BFC6C0] leading-relaxed max-w-2xl">
                Cada plano nasce da investigação completa em consultório — sem
                dietas engessadas, sem terrorismo alimentar e com foco no que
                realmente funciona para o seu metabolismo.
              </p>
            </div>

            <div className="border-b border-white/10">
              {METHOD_PILLARS.map((pillar) => (
                <div
                  key={pillar.number}
                  className="reveal-item border-t border-white/10 py-7 flex items-start gap-6 sm:gap-8"
                >
                  <span className="font-serif font-light text-3xl sm:text-4xl text-[#C79B6D] tabular-nums leading-none shrink-0 pt-1">
                    {pillar.number}
                  </span>
                  <div className="space-y-2">
                    <h3 className="font-serif text-2xl sm:text-[1.65rem] font-normal text-[#F4F1EA] leading-snug">
                      {pillar.title}
                    </h3>
                    <p className="text-sm sm:text-base text-[#BFC6C0] leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="reveal-item pt-2">
              <a
                href={WHATSAPP_DEFAULT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 px-6 py-3.5 min-h-[46px] rounded-md bg-[#C79B6D] hover:bg-[#B58656] text-[#0F1612] text-[11px] font-semibold tracking-[0.18em] uppercase transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4F1EA]"
              >
                <span>AGENDAR CONSULTA COMPLETA</span>
                <ArrowRight className="w-4 h-4 stroke-[1.8]" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
