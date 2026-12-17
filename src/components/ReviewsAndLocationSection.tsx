import {
  Accessibility,
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  Clock,
  CreditCard,
  MapPin,
  Navigation,
  Phone,
  Star,
} from "lucide-react";
import {
  ADDRESS,
  FACILITY_FEATURES,
  GOOGLE_MAPS_DIRECTIONS_URL,
  GOOGLE_MAPS_EMBED_URL,
  GOOGLE_MAPS_PROFILE_URL,
  HOURS_LABEL,
  HOURS_NOTE,
  PHONE_DISPLAY,
  PHONE_HREF,
  REVIEWS,
  WHATSAPP_DEFAULT_URL,
} from "@/lib/site-data";

const FACILITY_ICONS = {
  calendar: CalendarCheck,
  accessibility: Accessibility,
  check: CheckCircle2,
  card: CreditCard,
} as const;

export function ReviewsAndLocationSection() {
  return (
    <section className="bg-[#F8F6F1] text-[#141D18] py-20 md:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div id="avaliacoes" className="reveal-section scroll-mt-24">
          <div className="reveal-item flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#141D18]/12">
            <div className="max-w-2xl space-y-3">
              <p className="text-[11px] font-medium tracking-[0.22em] uppercase text-[#855A31]">
                04 — AVALIAÇÕES VERIFICADAS
              </p>
              <h2 className="font-serif font-light text-3xl sm:text-4xl md:text-5xl leading-[1.1] tracking-[-0.01em] text-[#141D18]">
                O que dizem as pacientes acompanhadas em consultório.
              </h2>
            </div>

            <div className="inline-flex items-center gap-4 px-5 py-3.5 rounded-lg border border-[#141D18]/12 bg-[#ECE7DE]/70 self-start md:self-auto">
              <span className="font-serif text-3xl sm:text-4xl font-light text-[#141D18] tabular-nums leading-none">
                5,0
              </span>
              <div className="space-y-1">
                <div
                  className="flex items-center gap-1"
                  aria-label="Avaliação 5 de 5 estrelas no Google"
                >
                  {[0, 1, 2, 3, 4].map((idx) => (
                    <Star
                      key={idx}
                      className="w-3.5 h-3.5 fill-[#C79B6D] text-[#C79B6D]"
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <p className="text-[11px] font-medium tracking-[0.12em] uppercase text-[#4D5851]">
                  Google • 5 avaliações registradas
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 mt-12">
            {REVIEWS.map((review) => (
              <article
                key={review.id}
                className="reveal-item rounded-lg border border-[#141D18]/12 bg-white/75 p-8 sm:p-10 flex flex-col justify-between gap-8"
              >
                <div className="space-y-4">
                  <span
                    className="block font-serif text-5xl leading-none text-[#C79B6D]/75 select-none"
                    aria-hidden="true"
                  >
                    “
                  </span>
                  <p className="font-serif text-xl sm:text-2xl font-normal leading-snug text-[#141D18]">
                    {review.quote}
                  </p>
                </div>

                <div className="pt-5 border-t border-[#141D18]/10 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold tracking-[0.08em] uppercase text-[#141D18]">
                      {review.authorLabel}
                    </p>
                    <p className="text-xs text-[#4D5851] mt-0.5">
                      {review.dateLabel}
                    </p>
                  </div>
                  <div
                    className="flex items-center gap-0.5"
                    aria-label={`${review.rating} de 5 estrelas`}
                  >
                    {[0, 1, 2, 3, 4].map((idx) => (
                      <Star
                        key={idx}
                        className="w-3.5 h-3.5 fill-[#C79B6D] text-[#C79B6D]"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div
          id="contato"
          className="reveal-section scroll-mt-24 mt-20 md:mt-28"
        >
          <div className="reveal-item max-w-2xl space-y-3 mb-10">
            <p className="text-[11px] font-medium tracking-[0.22em] uppercase text-[#855A31]">
              05 — CONSULTÓRIO & CONTATO
            </p>
            <h2 className="font-serif font-light text-3xl sm:text-4xl md:text-5xl leading-[1.1] tracking-[-0.01em] text-[#141D18]">
              Atendimento presencial em Santa Regina, Itajaí.
            </h2>
          </div>

          <div className="reveal-item grid grid-cols-1 lg:grid-cols-12 rounded-lg overflow-hidden border border-[#141D18]/15 shadow-sm">
            <div className="lg:col-span-6 bg-[#141D18] text-[#F4F1EA] p-7 sm:p-10 lg:p-12 flex flex-col justify-between gap-8">
              <div className="space-y-6">
                <div className="flex items-start gap-3.5">
                  <MapPin
                    className="w-5 h-5 text-[#C79B6D] mt-0.5 shrink-0 stroke-[1.6]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-[11px] font-medium tracking-[0.18em] uppercase text-[#C79B6D]">
                      Endereço
                    </p>
                    <p className="mt-1 text-sm sm:text-base text-[#F4F1EA] leading-relaxed">
                      {ADDRESS.full}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock
                    className="w-5 h-5 text-[#C79B6D] mt-0.5 shrink-0 stroke-[1.6]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-[11px] font-medium tracking-[0.18em] uppercase text-[#C79B6D]">
                      Horário de Atendimento
                    </p>
                    <p className="mt-1 text-sm sm:text-base text-[#F4F1EA]">
                      {HOURS_LABEL}
                    </p>
                    <p className="mt-0.5 text-xs text-[#BFC6C0]">{HOURS_NOTE}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone
                    className="w-5 h-5 text-[#C79B6D] mt-0.5 shrink-0 stroke-[1.6]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-[11px] font-medium tracking-[0.18em] uppercase text-[#C79B6D]">
                      WhatsApp & Telefone
                    </p>
                    <a
                      href={PHONE_HREF}
                      className="mt-1 inline-block text-sm sm:text-base text-[#F4F1EA] hover:text-[#E2C29B] transition-colors tabular-nums"
                    >
                      {PHONE_DISPLAY}
                    </a>
                  </div>
                </div>

                <div className="pt-5 border-t border-white/10">
                  <p className="text-[11px] font-medium tracking-[0.18em] uppercase text-[#BFC6C0] mb-3.5">
                    Estrutura & Comodidades
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {FACILITY_FEATURES.map((feat) => {
                      const Icon = FACILITY_ICONS[feat.icon];
                      return (
                        <div
                          key={feat.label}
                          className="flex items-center gap-2.5 text-xs text-[#D5DBD6]"
                        >
                          <Icon
                            className="w-4 h-4 text-[#C79B6D] shrink-0 stroke-[1.6]"
                            aria-hidden="true"
                          />
                          <span>{feat.label}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="space-y-3 pt-4 border-t border-white/10">
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={WHATSAPP_DEFAULT_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 min-h-[46px] rounded-md bg-[#C79B6D] hover:bg-[#B58656] text-[#0F1612] text-[11px] font-semibold tracking-[0.18em] uppercase transition-colors"
                  >
                    <span>AGENDAR PELO WHATSAPP</span>
                    <ArrowRight
                      className="w-4 h-4 stroke-[1.8]"
                      aria-hidden="true"
                    />
                  </a>

                  <a
                    href={GOOGLE_MAPS_PROFILE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2.5 px-5 py-3.5 min-h-[46px] rounded-md border border-white/25 hover:border-[#C79B6D] text-[#F4F1EA] hover:text-[#E2C29B] text-[11px] font-medium tracking-[0.18em] uppercase transition-colors"
                  >
                    <span>VER NO GOOGLE MAPS</span>
                    <ArrowRight
                      className="w-4 h-4 stroke-[1.6]"
                      aria-hidden="true"
                    />
                  </a>
                </div>

                <a
                  href={GOOGLE_MAPS_DIRECTIONS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 py-1.5 text-xs text-[#C79B6D] hover:text-[#E2C29B] transition-colors"
                >
                  <Navigation className="w-3.5 h-3.5 stroke-[1.6]" aria-hidden="true" />
                  <span>Traçar rota GPS até o consultório</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 relative min-h-[340px] lg:min-h-full bg-[#ECE7DE]">
              <iframe
                src={GOOGLE_MAPS_EMBED_URL}
                title="Localização do consultório Gabriela Souza Nutricionista em Santa Regina, Itajaí - SC"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full min-h-[340px] border-0 grayscale-[28%] contrast-[0.96]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
