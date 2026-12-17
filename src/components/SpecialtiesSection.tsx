"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";
import {
  SPECIALTIES,
  type SpecialtyItem,
  buildWhatsAppUrl,
} from "@/lib/site-data";

export function SpecialtiesSection() {
  const [activeId, setActiveId] = useState<string>("todas");

  const selectedSpecialty: SpecialtyItem | undefined =
    activeId === "todas"
      ? undefined
      : SPECIALTIES.find((item) => item.id === activeId);

  const otherSpecialties = selectedSpecialty
    ? SPECIALTIES.filter((item) => item.id !== selectedSpecialty.id)
    : [];

  return (
    <section
      id="especialidades"
      className="reveal-section scroll-mt-20 bg-[#F8F6F1] text-[#141D18] py-20 md:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="reveal-item flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#141D18]/12">
          <div className="max-w-2xl space-y-3">
            <p className="text-[11px] font-medium tracking-[0.22em] uppercase text-[#855A31]">
              01 — ESPECIALIDADES
            </p>
            <h2 className="font-serif font-light text-3xl sm:text-4xl md:text-5xl leading-[1.1] tracking-[-0.01em] text-[#141D18]">
              Acompanhamento pensado para a fase que você está vivendo.
            </h2>
          </div>
          <p className="max-w-md text-sm md:text-base text-[#4D5851] leading-relaxed">
            Selecione o foco principal da sua consulta para conhecer a abordagem
            clínica e iniciar seu agendamento com contexto direto no WhatsApp.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Filtrar especialidades nutricionais"
          className="reveal-item flex flex-wrap items-center gap-2.5 py-8"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeId === "todas"}
            onClick={() => setActiveId("todas")}
            className={`min-h-[44px] px-4 py-2 rounded-md text-[11px] font-medium tracking-[0.16em] uppercase border transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#855A31] ${
              activeId === "todas"
                ? "bg-[#141D18] text-[#F4F1EA] border-[#141D18]"
                : "bg-transparent text-[#141D18]/75 border-[#141D18]/18 hover:border-[#855A31] hover:text-[#141D18]"
            }`}
          >
            Todas as áreas
          </button>

          {SPECIALTIES.map((item) => {
            const isSelected = activeId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveId(item.id)}
                className={`min-h-[44px] px-4 py-2 rounded-md text-[11px] font-medium tracking-[0.16em] uppercase border transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#855A31] ${
                  isSelected
                    ? "bg-[#141D18] text-[#F4F1EA] border-[#141D18]"
                    : "bg-transparent text-[#141D18]/75 border-[#141D18]/18 hover:border-[#855A31] hover:text-[#141D18]"
                }`}
              >
                <span className="mr-1.5 text-[#855A31] tabular-nums">
                  {isSelected ? "" : `${item.number} `}
                </span>
                {item.shortLabel}
              </button>
            );
          })}
        </div>

        {selectedSpecialty ? (
          <div className="space-y-8">
            <article className="grid grid-cols-1 lg:grid-cols-12 rounded-lg overflow-hidden border border-[#141D18]/12 bg-[#ECE7DE]/60">
              <div className="lg:col-span-5 relative aspect-[4/3] lg:aspect-auto lg:min-h-[440px] overflow-hidden bg-[#141D18]">
                <Image
                  src={selectedSpecialty.image}
                  alt={selectedSpecialty.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className={`object-cover ${
                    selectedSpecialty.harmonize
                      ? "contrast-[0.98] saturate-[0.92] sepia-[0.06]"
                      : ""
                  }`}
                />
              </div>

              <div className="lg:col-span-7 p-7 sm:p-10 lg:p-12 flex flex-col justify-between gap-8">
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <span className="font-serif text-xl text-[#855A31] tabular-nums">
                      {selectedSpecialty.number}
                    </span>
                    <span className="h-px w-8 bg-[#141D18]/20" aria-hidden="true" />
                    <span className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#4D5851]">
                      {selectedSpecialty.shortLabel}
                    </span>
                  </div>

                  <h3 className="font-serif text-3xl sm:text-4xl font-light leading-tight text-[#141D18]">
                    {selectedSpecialty.title}
                  </h3>

                  <p className="text-base font-medium text-[#855A31]">
                    {selectedSpecialty.subtitle}
                  </p>

                  <p className="text-sm sm:text-base text-[#4D5851] leading-relaxed">
                    {selectedSpecialty.description}
                  </p>

                  <ul className="space-y-2.5 pt-2">
                    {selectedSpecialty.highlights.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 text-sm text-[#141D18]"
                      >
                        <Check
                          className="w-4 h-4 mt-0.5 text-[#855A31] shrink-0 stroke-[2]"
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-[#141D18]/12">
                  <a
                    href={buildWhatsAppUrl(selectedSpecialty.title)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-3 px-6 py-3.5 min-h-[46px] rounded-md bg-[#141D18] hover:bg-[#1B2720] text-[#F4F1EA] text-[11px] font-semibold tracking-[0.18em] uppercase transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#855A31]"
                  >
                    <span>AGENDAR ESTA CONSULTA</span>
                    <ArrowRight className="w-4 h-4 stroke-[1.8]" aria-hidden="true" />
                  </a>

                  <button
                    type="button"
                    onClick={() => setActiveId("todas")}
                    className="inline-flex items-center justify-center px-5 py-3.5 min-h-[46px] rounded-md border border-[#141D18]/25 hover:border-[#141D18] text-[#141D18] text-[11px] font-medium tracking-[0.16em] uppercase transition-colors"
                  >
                    VER TODAS
                  </button>
                </div>
              </div>
            </article>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {otherSpecialties.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveId(item.id)}
                  className="text-left p-5 rounded-lg border border-[#141D18]/12 bg-[#ECE7DE]/45 hover:bg-[#ECE7DE] hover:border-[#855A31]/50 transition-colors flex flex-col justify-between gap-3 min-h-[112px]"
                >
                  <span className="font-serif text-sm text-[#855A31] tabular-nums">
                    {item.number}
                  </span>
                  <span className="font-serif text-lg text-[#141D18] leading-snug">
                    {item.title}
                  </span>
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {SPECIALTIES.map((item, idx) => {
              const colSpanClass =
                idx === 0
                  ? "lg:col-span-7"
                  : idx === 1
                  ? "lg:col-span-5"
                  : "lg:col-span-4";
              const imageAspectClass =
                idx === 0
                  ? "aspect-[4/3] lg:aspect-[16/10]"
                  : idx === 1
                  ? "aspect-[4/3] lg:aspect-[4/3.6]"
                  : "aspect-[4/3]";

              return (
                <article
                  key={item.id}
                  className={`${colSpanClass} group rounded-lg overflow-hidden border border-[#141D18]/12 bg-[#ECE7DE]/55 flex flex-col justify-between transition-colors duration-300 hover:border-[#855A31]/45`}
                >
                  <div>
                    <div
                      className={`relative w-full ${imageAspectClass} overflow-hidden bg-[#141D18]`}
                    >
                      <Image
                        src={item.image}
                        alt={item.imageAlt}
                        fill
                        sizes={
                          idx === 0
                            ? "(max-width: 1024px) 100vw, 58vw"
                            : idx === 1
                            ? "(max-width: 1024px) 100vw, 42vw"
                            : "(max-width: 1024px) 100vw, 33vw"
                        }
                        className={`object-cover transition-transform duration-700 group-hover:scale-[1.03] ${
                          item.harmonize
                            ? "contrast-[0.98] saturate-[0.92] sepia-[0.06]"
                            : ""
                        }`}
                      />
                      <span className="absolute top-4 left-4 inline-flex items-center justify-center px-2.5 py-1 rounded bg-[#0F1612]/80 backdrop-blur-sm text-[11px] font-medium tracking-[0.16em] text-[#E2C29B] tabular-nums">
                        {item.number}
                      </span>
                    </div>

                    <div className="p-6 sm:p-7 space-y-3">
                      <h3 className="font-serif text-2xl sm:text-[1.65rem] font-normal leading-snug text-[#141D18]">
                        {item.title}
                      </h3>
                      <p className="text-sm font-medium text-[#855A31]">
                        {item.subtitle}
                      </p>
                      <p className="text-sm text-[#4D5851] leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 sm:px-7 pb-6 sm:pb-7 pt-4 border-t border-[#141D18]/10 flex items-center justify-between gap-3">
                    <a
                      href={buildWhatsAppUrl(item.title)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2.5 min-h-[44px] text-[11px] font-semibold tracking-[0.18em] uppercase text-[#141D18] hover:text-[#855A31] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#855A31] rounded-sm"
                    >
                      <span>AGENDAR ESTA CONSULTA</span>
                      <ArrowRight
                        className="w-4 h-4 stroke-[1.8] transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </a>

                    <button
                      type="button"
                      onClick={() => setActiveId(item.id)}
                      className="min-h-[44px] px-2 text-[11px] font-medium tracking-[0.14em] uppercase text-[#4D5851] hover:text-[#141D18] transition-colors"
                    >
                      Detalhes
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
