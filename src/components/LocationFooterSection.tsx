"use client";

import Image from "next/image";
import { FileDown, Mail, MapPin, Phone } from "lucide-react";
import { LEGACY_METRICS, PROXIMITY_POINTS } from "@/data/project";

interface LocationFooterSectionProps {
  onOpenVisitModal: () => void;
}

export default function LocationFooterSection({
  onOpenVisitModal,
}: LocationFooterSectionProps) {
  return (
    <footer
      id="location"
      aria-labelledby="location-heading"
      className="bg-[#FFFCFA]"
    >
      {/* Developer Legacy Strip */}
      <div className="border-b border-[#1B1917]/10 bg-[#F7F2EC]/40 py-12 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#B66E43]">
              SPLENDORA · DARSHANAM · MSK VENTURES LLP
            </p>
            <p className="text-xs text-[#6E655D]">
              Trusted residential &amp; commercial developer across Vadodara
            </p>
          </div>

          <dl className="mt-6 grid grid-cols-2 gap-6 border-t border-[#1B1917]/10 pt-6 lg:grid-cols-4">
            {LEGACY_METRICS.map((metric) => (
              <div key={metric.label}>
                <dt className="text-xs font-medium text-[#6E655D]">
                  {metric.label}
                </dt>
                <dd className="tabular-nums mt-1 text-3xl font-semibold tracking-[-0.03em] text-[#1B1917] sm:text-4xl">
                  {metric.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      {/* Location & Proximity Grid */}
      <div className="border-b border-[#1B1917]/10 py-14 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            {/* Left: Location Map Frame */}
            <div className="lg:col-span-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#B66E43]">
                04 · SITE ADDRESS &amp; CONNECTIVITY
              </p>
              <h2
                id="location-heading"
                className="mt-2 text-3xl font-semibold tracking-[-0.03em] text-[#1B1917] sm:text-4xl"
              >
                Makarpura, Vadodara
              </h2>
              <p className="tabular-nums mt-2 text-sm text-[#6E655D]">
                Near Makarpura Airforce Station, Vadodara, Gujarat - 390014
              </p>

              <div className="relative mt-6 aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#1B1917]/10 bg-[#F7F2EC]">
                <Image
                  src="/assets/location-map.jpeg"
                  alt="Site vicinity road network near Makarpura Airforce Station, Vadodara"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                {/* Editorial site marker on top of the minimalist road map */}
                <div className="absolute inset-0 flex items-center justify-center p-4">
                  <div className="rounded-xl border border-[#1B1917]/15 bg-[#FFFCFA]/95 px-4 py-3 text-center backdrop-blur-sm">
                    <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#B66E43]">
                      <MapPin className="h-3.5 w-3.5" />
                      <span>KingsVille Phase 2</span>
                    </div>
                    <p className="tabular-nums mt-0.5 text-xs text-[#6E655D]">
                      Makarpura Airforce Station Corridor · 390014
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Proximity Points & Contact Actions */}
            <div className="lg:col-span-6 lg:pt-8">
              <div className="border-t border-[#1B1917]/10">
                {PROXIMITY_POINTS.map((point) => (
                  <div
                    key={point.landmark}
                    className="flex flex-col gap-1 border-b border-[#1B1917]/10 py-4 sm:flex-row sm:items-baseline sm:justify-between"
                  >
                    <div>
                      <p className="text-sm font-semibold text-[#1B1917]">
                        {point.landmark}
                      </p>
                      <p className="text-xs text-[#6E655D]">{point.note}</p>
                    </div>
                    <span className="tabular-nums shrink-0 text-sm font-medium text-[#B66E43]">
                      {point.distance}
                    </span>
                  </div>
                ))}
              </div>

              {/* Direct Contact & Brochure Actions */}
              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                <a
                  href="tel:+917434001001"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-[#1B1917]/15 bg-[#FFFCFA] px-5 text-sm font-medium text-[#1B1917] transition-colors hover:border-[#1B1917] hover:bg-[#F7F2EC]"
                >
                  <Phone className="h-4 w-4 text-[#B66E43]" />
                  <span className="tabular-nums">+91 74340 01001</span>
                </a>

                <a
                  href="mailto:kingsville@darshanam.co.in"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-[#1B1917]/15 bg-[#FFFCFA] px-5 text-sm font-medium text-[#1B1917] transition-colors hover:border-[#1B1917] hover:bg-[#F7F2EC]"
                >
                  <Mail className="h-4 w-4 text-[#B66E43]" />
                  <span className="truncate">kingsville@darshanam.co.in</span>
                </a>

                <a
                  href="/assets/brochure.pdf"
                  download
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-[#1B1917]/15 bg-[#F7F2EC] px-5 text-sm font-medium text-[#1B1917] transition-colors hover:border-[#1B1917]"
                >
                  <FileDown className="h-4 w-4 text-[#B66E43]" />
                  <span>Download Official Brochure</span>
                </a>

                <button
                  type="button"
                  onClick={onOpenVisitModal}
                  className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-[#1B1917] px-5 text-sm font-medium text-[#FFFCFA] transition-colors hover:bg-[#B66E43]"
                >
                  Book Private Site Visit
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* RERA & Legal Disclaimer Footer */}
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-10">
        <div className="flex flex-col gap-4 border-b border-[#1B1917]/10 pb-6 md:flex-row md:items-center md:justify-between">
          <p className="tabular-nums text-xs font-medium text-[#1B1917]">
            RERA No. PR/GJ/VADODARA/VADODARA/Vadodara Municipal
            Corporation/RAA13857/220724/311229 ·{" "}
            <a
              href="https://gujrera.gujarat.gov.in"
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-[#1B1917]/30 underline-offset-4 hover:text-[#B66E43]"
            >
              gujrera.gujarat.gov.in
            </a>
          </p>
          <p className="text-xs text-[#6E655D]">
            Splendora by Darshanam · MSK Ventures LLP
          </p>
        </div>

        <p className="mt-5 text-[11px] leading-relaxed text-[#6E655D]">
          Disclaimer: All architectural renderings, 3D scale models, and interior
          illustrations on this microsite are artistic impressions for visual
          reference only. Specifications, dimensions, and layout details are
          subject to sanctioned plans and the official allotment agreement.
        </p>
      </div>
    </footer>
  );
}
