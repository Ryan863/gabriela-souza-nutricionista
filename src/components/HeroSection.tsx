import Image from "next/image";
import { Activity, ArrowRight, Clock, HeartPulse, Star } from "lucide-react";
import { HERO_PILLARS, WHATSAPP_DEFAULT_URL } from "@/lib/site-data";

const PILLAR_ICONS = {
  star: Star,
  activity: Activity,
  heart: HeartPulse,
  clock: Clock,
} as const;

export function HeroSection() {
  return (
    <section
      id="topo"
      className="relative min-h-[100svh] -mt-16 md:-mt-20 pt-28 md:pt-36 pb-10 md:pb-14 flex flex-col justify-between overflow-hidden bg-[#0F1612]"
    >
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-desktop.jpg"
          alt="Consultório acolhedor de Gabriela Souza Nutricionista com luz natural e elementos botânicos"
          fill
          priority
          sizes="100vw"
          className="hidden md:block object-cover object-center"
        />
        <Image
          src="/images/hero-mobile.jpg"
          alt="Consultório acolhedor de Gabriela Souza Nutricionista com luz natural e chá de ervas"
          fill
          priority
          sizes="100vw"
          className="block md:hidden object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0F1612] via-[#0F1612]/85 to-[#0F1612]/25"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0F1612] via-[#0F1612]/25 to-[#0F1612]/65"
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12 my-auto pt-4">
        <div className="max-w-2xl space-y-6">
          <div className="hero-reveal flex items-center gap-3">
            <span className="h-px w-8 bg-[#C79B6D]" aria-hidden="true" />
            <p className="text-[11px] font-medium tracking-[0.24em] uppercase text-[#E2C29B]">
              SAÚDE DA MULHER • MENOPAUSA • ITAJAÍ - SC
            </p>
          </div>

          <h1 className="hero-reveal font-serif font-light text-4xl sm:text-5xl md:text-6xl lg:text-[4.15rem] leading-[1.06] tracking-[-0.01em] text-[#F4F1EA]">
            Aprenda a comer o que seu corpo precisa e{" "}
            <em className="italic text-[#E2C29B]">emagreça com saúde.</em>
            <span className="sr-only">
              {" "}
              — Gabriela Souza Nutricionista em Itajaí, SC
            </span>
          </h1>

          <p className="hero-reveal text-base md:text-lg text-[#D5DBD6] leading-relaxed max-w-xl font-light">
            Nutrição clínica feminina para menopausa, suporte a canetas
            emagrecedoras e saúde intestinal — com exame de bioimpedância e
            cardápio personalizado de acordo com os seus exames.
          </p>

          <div className="hero-reveal flex flex-wrap items-center gap-3.5 pt-2">
            <a
              href={WHATSAPP_DEFAULT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 px-6 py-3.5 min-h-[46px] rounded-md bg-[#C79B6D] hover:bg-[#B58656] text-[#0F1612] text-[11px] font-semibold tracking-[0.18em] uppercase transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4F1EA]"
            >
              <span>AGENDAR PELO WHATSAPP</span>
              <ArrowRight className="w-4 h-4 stroke-[1.8]" aria-hidden="true" />
            </a>

            <a
              href="#especialidades"
              className="inline-flex items-center justify-center gap-3 px-6 py-3.5 min-h-[46px] rounded-md border border-white/30 bg-white/[0.03] hover:border-[#C79B6D] hover:text-[#E2C29B] text-[#F4F1EA] text-[11px] font-medium tracking-[0.18em] uppercase transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C79B6D]"
            >
              <span>VER ESPECIALIDADES</span>
              <ArrowRight className="w-4 h-4 stroke-[1.6]" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12 mt-14 md:mt-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {HERO_PILLARS.map((pillar) => {
            const Icon = PILLAR_ICONS[pillar.icon];
            return (
              <div
                key={pillar.id}
                className="hero-reveal bg-white/[0.045] backdrop-blur-md border border-white/10 rounded-md p-5 flex items-start gap-3.5 hover:border-[#C79B6D]/45 transition-colors duration-300"
              >
                <div className="mt-0.5 text-[#C79B6D] shrink-0">
                  <Icon className="w-5 h-5 stroke-[1.6]" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="text-sm font-medium text-[#F4F1EA] leading-snug">
                    {pillar.title}
                  </h2>
                  <p className="mt-1 text-xs text-[#BFC6C0] leading-relaxed">
                    {pillar.subtitle}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
