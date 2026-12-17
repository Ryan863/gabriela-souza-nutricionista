import { ArrowRight } from "lucide-react";
import {
  HOURS_LABEL,
  HOURS_NOTE,
  PROCESS_STEPS,
  WHATSAPP_DEFAULT_URL,
} from "@/lib/site-data";

export function ProcessSection() {
  return (
    <section
      id="consulta"
      className="reveal-section scroll-mt-20 bg-[#ECE7DE] text-[#141D18] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="reveal-item max-w-2xl space-y-3 mb-12 md:mb-16">
          <p className="text-[11px] font-medium tracking-[0.22em] uppercase text-[#855A31]">
            03 — COMO FUNCIONA
          </p>
          <h2 className="font-serif font-light text-3xl sm:text-4xl md:text-5xl leading-[1.1] tracking-[-0.01em] text-[#141D18]">
            Do primeiro contato ao plano que cabe no seu dia a dia.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {PROCESS_STEPS.map((step, index) => (
            <div
              key={step.number}
              className="reveal-item border-t border-[#141D18]/25 pt-6 flex flex-col justify-between gap-4"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-serif font-light text-4xl text-[#855A31] tabular-nums leading-none">
                    {step.number}
                  </span>
                  {index < PROCESS_STEPS.length - 1 && (
                    <ArrowRight
                      className="hidden lg:block w-4 h-4 text-[#141D18]/30 stroke-[1.5]"
                      aria-hidden="true"
                    />
                  )}
                </div>

                <h3 className="font-serif text-2xl font-normal text-[#141D18] leading-snug">
                  {step.title}
                </h3>

                <p className="text-sm text-[#4D5851] leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="reveal-item mt-14 pt-8 border-t border-[#141D18]/12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
          <div className="space-y-1">
            <p className="text-sm font-medium text-[#141D18]">{HOURS_LABEL}</p>
            <p className="text-xs text-[#4D5851]">{HOURS_NOTE}</p>
          </div>

          <a
            href={WHATSAPP_DEFAULT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 px-6 py-3.5 min-h-[46px] rounded-md bg-[#141D18] hover:bg-[#1B2720] text-[#F4F1EA] text-[11px] font-semibold tracking-[0.18em] uppercase transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#855A31]"
          >
            <span>MARCAR MINHA CONSULTA</span>
            <ArrowRight className="w-4 h-4 stroke-[1.8]" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
