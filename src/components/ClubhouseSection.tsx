"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import {
  AMENITIES,
  CLUB_PHOTOS,
  type AmenityCategory,
} from "@/data/project";

const CATEGORIES: AmenityCategory[] = [
  "All",
  "Club & Leisure",
  "Sports & Wellness",
  "Security & Greens",
];

export default function ClubhouseSection() {
  const [selectedCategory, setSelectedCategory] =
    useState<AmenityCategory>("All");

  const filteredAmenities = useMemo(() => {
    if (selectedCategory === "All") return AMENITIES;
    return AMENITIES.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section
      id="clubhouse"
      aria-labelledby="clubhouse-heading"
      className="border-b border-[#1B1917]/10 bg-[#FFFCFA] py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Heading */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#B66E43]">
              02 · THE KINGSVILLE CLUB &amp; GROUNDS
            </p>
            <h2
              id="clubhouse-heading"
              className="mt-2 text-3xl font-semibold tracking-[-0.03em] text-[#1B1917] sm:text-4xl"
            >
              <span className="tabular-nums">25+</span> Lifestyle Amenities
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#6E655D]">
            Anchored by a private brick-and-timber clubhouse, temperature-balanced
            pool, acoustic screening room, and manicured landscaped greens.
          </p>
        </div>

        {/* Editorial 4-Photo Showcase */}
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:mt-10 lg:gap-6">
          {CLUB_PHOTOS.map((photo) => (
            <figure
              key={photo.id}
              className="group overflow-hidden rounded-2xl border border-[#1B1917]/10 bg-[#F7F2EC]"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <Image
                  src={photo.image}
                  alt={photo.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, 50vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <figcaption className="border-t border-[#1B1917]/10 bg-[#FFFCFA] px-5 py-4">
                <h3 className="text-base font-semibold tracking-[-0.01em] text-[#1B1917]">
                  {photo.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#6E655D] sm:text-sm">
                  {photo.subtitle}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Filterable Category Pills */}
        <div className="mt-12 border-t border-[#1B1917]/10 pt-10">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <h3 className="text-lg font-semibold tracking-[-0.02em] text-[#1B1917]">
              Community Directory
              <span className="tabular-nums ml-2 text-sm font-normal text-[#6E655D]">
                ({filteredAmenities.length})
              </span>
            </h3>

            <div
              role="group"
              aria-label="Filter amenities by category"
              className="no-scrollbar -mx-4 flex items-center gap-2 overflow-x-auto px-4 sm:mx-0 sm:px-0"
            >
              {CATEGORIES.map((category) => {
                const isActive = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setSelectedCategory(category)}
                    className={`inline-flex min-h-[44px] shrink-0 items-center rounded-full border px-4 text-xs font-medium transition-colors sm:text-sm ${
                      isActive
                        ? "border-[#1B1917] bg-[#1B1917] text-[#FFFCFA]"
                        : "border-[#1B1917]/15 bg-[#F7F2EC] text-[#6E655D] hover:border-[#1B1917]/40 hover:text-[#1B1917]"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Single-axis Hairline Amenity Grid */}
          <div className="mt-6 grid grid-cols-1 border-t border-[#1B1917]/10 sm:grid-cols-2 lg:grid-cols-3">
            {filteredAmenities.map((item) => (
              <div
                key={item.name}
                className="flex items-center justify-between gap-4 border-b border-[#1B1917]/10 py-3.5 sm:pr-6"
              >
                <span className="text-sm font-medium text-[#1B1917]">
                  {item.name}
                </span>
                <span className="shrink-0 text-[11px] font-medium uppercase tracking-[0.08em] text-[#6E655D]">
                  {item.category}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
