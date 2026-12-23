"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  Check,
  Maximize2,
  MessageCircle,
  X,
  ZoomIn,
} from "lucide-react";
import { FLOOR_PLANS, buildWhatsAppUrl } from "@/data/project";

export default function FloorPlanExplorer() {
  const [activeId, setActiveId] = useState(FLOOR_PLANS[0].id);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const activePlan =
    FLOOR_PLANS.find((plan) => plan.id === activeId) ?? FLOOR_PLANS[0];

  useEffect(() => {
    if (!lightboxOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setLightboxOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxOpen]);

  const whatsappHref = buildWhatsAppUrl(
    `Hello Darshanam KingsVille Phase 2 team, I would like pricing, plot dimensions, and unit availability for ${activePlan.whatsappPlanName}.`
  );

  return (
    <section
      id="floor-plans"
      aria-labelledby="floor-plans-heading"
      className="border-b border-[#1B1917]/10 bg-[#F7F2EC]/60 py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Section Heading */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#B66E43]">
              01 · MASTER LAYOUT &amp; TYPOLOGIES
            </p>
            <h2
              id="floor-plans-heading"
              className="mt-2 text-3xl font-semibold tracking-[-0.03em] text-[#1B1917] sm:text-4xl"
            >
              Floor Plan Explorer
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#6E655D]">
            Select any residence typology to inspect ground-to-terrace zoning,
            assigned unit numbers, and private garden orientation.
          </p>
        </div>

        {/* Horizontal Scrollable Tab Bar */}
        <div
          role="tablist"
          aria-label="Residence floor plans"
          className="no-scrollbar -mx-4 mt-8 flex items-center gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:px-0"
        >
          {FLOOR_PLANS.map((plan) => {
            const isSelected = plan.id === activePlan.id;
            return (
              <button
                key={plan.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveId(plan.id)}
                className={`inline-flex min-h-[44px] shrink-0 items-center rounded-full border px-4 text-xs font-medium transition-colors sm:text-sm ${
                  isSelected
                    ? "border-[#1B1917] bg-[#1B1917] text-[#FFFCFA]"
                    : "border-[#1B1917]/15 bg-[#FFFCFA] text-[#6E655D] hover:border-[#1B1917]/40 hover:text-[#1B1917]"
                }`}
              >
                {plan.tabLabel}
              </button>
            );
          })}
        </div>

        {/* Plan Viewer + Specification Panel */}
        <div className="mt-6 grid gap-6 lg:grid-cols-12 lg:items-start lg:gap-10">
          {/* Left Panel: Crisp High-Res Plan Image with Click-to-Zoom */}
          <div className="lg:col-span-7">
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              aria-label={`Zoom ${activePlan.title}`}
              className="group relative block w-full overflow-hidden rounded-2xl border border-[#1B1917]/10 bg-[#FFFCFA] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B66E43]"
            >
              <div className="relative aspect-[16/10] w-full bg-[#FFFCFA]">
                <Image
                  src={activePlan.image}
                  alt={activePlan.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="object-contain p-2 transition-transform duration-300 group-hover:scale-[1.015] sm:p-4"
                />
              </div>
              <div className="flex items-center justify-between border-t border-[#1B1917]/10 bg-[#FFFCFA] px-4 py-3 sm:px-5">
                <span className="text-xs font-medium text-[#6E655D]">
                  Tap plan to inspect architectural dimensions
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1B1917]">
                  <ZoomIn className="h-3.5 w-3.5 text-[#B66E43]" />
                  <span>Zoom Plan</span>
                </span>
              </div>
            </button>
          </div>

          {/* Right Panel: Unit Numbers, Configuration & WhatsApp Inquiry */}
          <div className="rounded-2xl border border-[#1B1917]/10 bg-[#FFFCFA] p-6 sm:p-8 lg:col-span-5">
            <div className="flex items-start justify-between gap-4 border-b border-[#1B1917]/10 pb-5">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#B66E43]">
                  {activePlan.bhk}
                </p>
                <h3 className="mt-1.5 text-2xl font-semibold tracking-[-0.02em] text-[#1B1917]">
                  {activePlan.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                aria-label="Open fullscreen plan"
                className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-full border border-[#1B1917]/10 text-[#6E655D] transition-colors hover:border-[#1B1917]/30 hover:text-[#1B1917]"
              >
                <Maximize2 className="h-4 w-4" />
              </button>
            </div>

            {/* Key Metadata */}
            <dl className="grid grid-cols-1 gap-4 border-b border-[#1B1917]/10 py-5 sm:grid-cols-2">
              <div>
                <dt className="text-[11px] font-medium uppercase tracking-[0.1em] text-[#6E655D]">
                  Assigned Units
                </dt>
                <dd className="tabular-nums mt-1 text-sm font-medium text-[#1B1917]">
                  {activePlan.units}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] font-medium uppercase tracking-[0.1em] text-[#6E655D]">
                  Levels / Scale
                </dt>
                <dd className="tabular-nums mt-1 text-sm font-medium text-[#1B1917]">
                  {activePlan.levels}
                </dd>
              </div>
            </dl>

            <p className="mt-5 text-sm leading-relaxed text-[#6E655D]">
              {activePlan.summary}
            </p>

            <ul className="mt-5 space-y-2.5">
              {activePlan.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-[#1B1917]"
                >
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#B66E43]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-7 pt-2">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#1B1917] px-6 text-sm font-medium text-[#FFFCFA] transition-colors hover:bg-[#B66E43]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Inquire on WhatsApp · {activePlan.tabLabel}</span>
              </a>
              <p className="tabular-nums mt-2.5 text-center text-xs text-[#6E655D]">
                Direct Sales Desk · +91 74340 01001
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox Modal for Floor Plan Zoom */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${activePlan.title} enlarged view`}
          className="fixed inset-0 z-50 flex flex-col bg-[#1B1917]/92 p-3 backdrop-blur-sm sm:p-6"
          onClick={() => setLightboxOpen(false)}
        >
          <div
            className="mx-auto flex w-full max-w-6xl items-center justify-between pb-3 text-[#FFFCFA]"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <p className="text-xs uppercase tracking-[0.14em] text-[#FFFCFA]/70">
                {activePlan.bhk} · <span className="tabular-nums">{activePlan.units}</span>
              </p>
              <p className="text-base font-medium sm:text-lg">{activePlan.title}</p>
            </div>
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Close floor plan zoom"
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-[#FFFCFA]/25 bg-[#FFFCFA]/10 text-[#FFFCFA] transition-colors hover:bg-[#FFFCFA]/20"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div
            className="relative mx-auto flex-1 w-full max-w-6xl overflow-auto rounded-xl bg-[#FFFCFA]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-full min-h-[420px] w-full">
              <Image
                src={activePlan.image}
                alt={activePlan.imageAlt}
                fill
                sizes="100vw"
                className="object-contain p-2 sm:p-6"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
