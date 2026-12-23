"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { ArrowDownRight, Box, Camera, ChevronLeft, ChevronRight } from "lucide-react";
import { HERO_SLIDES } from "@/data/project";

const ArchitecturalModel3D = dynamic(() => import("./ArchitecturalModel3D"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center bg-[#F7F2EC]">
      <div className="text-center">
        <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#B66E43]">
          Loading Architectural Maquette
        </p>
        <p className="mt-1.5 text-xs text-[#6E655D]">
          Preparing interactive 3D scale model…
        </p>
      </div>
    </div>
  ),
});

interface HeroSectionProps {
  onOpenVisitModal: () => void;
}

export default function HeroSection({ onOpenVisitModal }: HeroSectionProps) {
  const [viewMode, setViewMode] = useState<"photo" | "3d">("photo");
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [firstPaintReady, setFirstPaintReady] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => setFirstPaintReady(true));
    return () => cancelAnimationFrame(id);
  }, []);

  const currentSlide = HERO_SLIDES[activeSlideIndex];

  const handlePrevSlide = () => {
    setActiveSlideIndex((prev) =>
      prev === 0 ? HERO_SLIDES.length - 1 : prev - 1
    );
  };

  const handleNextSlide = () => {
    setActiveSlideIndex((prev) =>
      prev === HERO_SLIDES.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <section
      aria-labelledby="hero-heading"
      className="border-b border-[#1B1917]/10 bg-[#FFFCFA]"
    >
      <div className="mx-auto max-w-7xl px-4 pt-5 pb-12 sm:px-6 sm:pt-8 sm:pb-16 lg:px-10 lg:pb-20">
        {/* Top bar above stage: View Switcher + Location tag */}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div
            role="tablist"
            aria-label="Hero showcase mode"
            className="inline-flex items-center rounded-full border border-[#1B1917]/10 bg-[#F7F2EC] p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === "photo"}
              onClick={() => setViewMode("photo")}
              className={`inline-flex min-h-[44px] items-center gap-2 rounded-full px-4 text-xs font-medium transition-colors sm:text-sm ${
                viewMode === "photo"
                  ? "bg-[#1B1917] text-[#FFFCFA]"
                  : "text-[#6E655D] hover:text-[#1B1917]"
              }`}
            >
              <Camera className="h-4 w-4" />
              <span>Photo Tour</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === "3d"}
              onClick={() => setViewMode("3d")}
              className={`inline-flex min-h-[44px] items-center gap-2 rounded-full px-4 text-xs font-medium transition-colors sm:text-sm ${
                viewMode === "3d"
                  ? "bg-[#1B1917] text-[#FFFCFA]"
                  : "text-[#6E655D] hover:text-[#1B1917]"
              }`}
            >
              <Box className="h-4 w-4" />
              <span>3D Scale Model</span>
            </button>
          </div>

          <span className="tabular-nums text-xs font-medium tracking-[0.04em] text-[#6E655D]">
            146 Villas · Vadodara 390014
          </span>
        </div>

        {/* Full-bleed Architectural Gallery Stage */}
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#1B1917]/10 bg-[#F7F2EC] sm:aspect-[16/9] lg:aspect-[21/10]">
          {viewMode === "photo" || !firstPaintReady ? (
            <>
              <Image
                src={currentSlide.image}
                alt={currentSlide.alt}
                fill
                priority
                sizes="(max-width: 768px) 100vw, (max-width: 1280px) 95vw, 1280px"
                className="object-cover transition-opacity duration-500"
              />

              {/* Subtle bottom gradient solely for caption legibility */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#1B1917]/65 via-[#1B1917]/20 to-transparent"
              />

              {/* Slide Selector & Caption Overlay */}
              <div className="absolute inset-x-3 bottom-3 z-10 flex flex-col gap-3 sm:inset-x-6 sm:bottom-5 sm:flex-row sm:items-end sm:justify-between">
                <div className="max-w-lg text-[#FFFCFA]">
                  <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#FFFCFA]/80">
                    {currentSlide.label}
                  </p>
                  <p className="mt-0.5 text-sm font-normal leading-snug text-[#FFFCFA]">
                    {currentSlide.caption}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1 rounded-full bg-[#FFFCFA]/90 p-1 backdrop-blur-md">
                    {HERO_SLIDES.map((slide, index) => (
                      <button
                        key={slide.id}
                        type="button"
                        onClick={() => setActiveSlideIndex(index)}
                        className={`inline-flex min-h-[44px] min-w-[44px] items-center justify-center whitespace-nowrap rounded-full px-3 text-xs font-medium transition-colors ${
                          activeSlideIndex === index
                            ? "bg-[#1B1917] text-[#FFFCFA]"
                            : "text-[#6E655D] hover:text-[#1B1917]"
                        }`}
                      >
                        <span className="hidden sm:inline">{slide.label}</span>
                        <span className="tabular-nums sm:hidden">0{index + 1}</span>
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={handlePrevSlide}
                    aria-label="Previous photo"
                    className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full bg-[#FFFCFA]/90 text-[#1B1917] backdrop-blur-md transition-colors hover:bg-[#FFFCFA]"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNextSlide}
                    aria-label="Next photo"
                    className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full bg-[#FFFCFA]/90 text-[#1B1917] backdrop-blur-md transition-colors hover:bg-[#FFFCFA]"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </>
          ) : (
            <ArchitecturalModel3D />
          )}
        </div>

        {/* Editorial Hero Typography & Primary Actions */}
        <div className="mt-8 grid gap-6 lg:mt-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#B66E43] sm:text-xs">
              SPLENDORA BY DARSHANAM · MAKARPURA, VADODARA
            </p>
            <h1
              id="hero-heading"
              className="mt-2.5 text-4xl font-semibold tracking-[-0.03em] text-[#1B1917] sm:text-5xl lg:text-6xl"
            >
              KingsVille Phase 2
            </h1>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#6E655D] sm:text-lg">
              <span className="tabular-nums">146</span> Imperial{" "}
              <span className="tabular-nums">3 &amp; 4</span> BHK Villas with
              Private Gardens · Plots{" "}
              <span className="tabular-nums">900 – 1,800</span> sq.ft.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:justify-end">
            <a
              href="#floor-plans"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-[#1B1917]/20 bg-[#FFFCFA] px-6 text-sm font-medium text-[#1B1917] transition-colors hover:border-[#1B1917] hover:bg-[#F7F2EC]"
            >
              <span>Explore Floor Plans</span>
              <ArrowDownRight className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={onOpenVisitModal}
              className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-[#B66E43] px-6 text-sm font-medium text-[#FFFCFA] transition-colors hover:bg-[#9E5B34]"
            >
              Book Private Visit
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
