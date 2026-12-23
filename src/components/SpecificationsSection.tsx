import { PAYMENT_MILESTONES, SPECIFICATIONS } from "@/data/project";

export default function SpecificationsSection() {
  return (
    <section
      id="specifications"
      aria-labelledby="specifications-heading"
      className="border-b border-[#1B1917]/10 bg-[#F7F2EC]/60 py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Specifications Heading */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#B66E43]">
              03 · CRAFTSMANSHIP &amp; SCHEDULE
            </p>
            <h2
              id="specifications-heading"
              className="mt-2 text-3xl font-semibold tracking-[-0.03em] text-[#1B1917] sm:text-4xl"
            >
              Specifications &amp; Payment Plan
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#6E655D]">
            Built with disciplined structural standards, concealed services, and
            a transparent construction-linked milestone schedule.
          </p>
        </div>

        {/* Single-axis Hairline Specifications Grid */}
        <div className="mt-10 grid grid-cols-1 border-t border-[#1B1917]/10 md:grid-cols-2 md:gap-x-12">
          {SPECIFICATIONS.map((spec, idx) => (
            <div
              key={spec.label}
              className="flex flex-col gap-1.5 border-b border-[#1B1917]/10 py-5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
            >
              <div className="flex items-baseline gap-3">
                <span className="tabular-nums text-xs font-medium text-[#B66E43]">
                  0{idx + 1}
                </span>
                <h3 className="text-sm font-semibold text-[#1B1917]">
                  {spec.label}
                </h3>
              </div>
              <p className="text-sm leading-relaxed text-[#6E655D] sm:max-w-sm sm:text-right">
                {spec.detail}
              </p>
            </div>
          ))}
        </div>

        {/* Construction-Linked Payment Terms */}
        <div className="mt-14">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="text-lg font-semibold tracking-[-0.02em] text-[#1B1917]">
              Construction-Linked Payment Milestones
            </h3>
            <span className="tabular-nums text-xs font-medium uppercase tracking-[0.12em] text-[#6E655D]">
              7 Stages · 100% Total
            </span>
          </div>

          {/* Desktop Horizontal Progress Strip */}
          <div className="mt-6 hidden lg:block">
            <div className="flex h-2 w-full overflow-hidden rounded-full bg-[#1B1917]/10">
              {PAYMENT_MILESTONES.map((item, idx) => {
                const widthValue = parseInt(item.percentage, 10);
                return (
                  <div
                    key={item.stage}
                    style={{ width: `${widthValue}%` }}
                    className={`h-full border-r border-[#FFFCFA] last:border-r-0 ${
                      idx === 0
                        ? "bg-[#B66E43]"
                        : idx < 4
                        ? "bg-[#1B1917]"
                        : "bg-[#6E655D]"
                    }`}
                  />
                );
              })}
            </div>

            <div className="mt-5 grid grid-cols-7 gap-4 border-t border-[#1B1917]/10 pt-4">
              {PAYMENT_MILESTONES.map((item) => (
                <div key={item.stage} className="pr-2">
                  <p className="tabular-nums text-2xl font-semibold tracking-[-0.02em] text-[#1B1917]">
                    {item.percentage}
                  </p>
                  <p className="mt-1 text-xs font-medium leading-snug text-[#6E655D]">
                    {item.stage}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Mobile & Tablet Clean Stacked Timeline */}
          <ol className="mt-5 divide-y divide-[#1B1917]/10 border-y border-[#1B1917]/10 lg:hidden">
            {PAYMENT_MILESTONES.map((item, idx) => (
              <li
                key={item.stage}
                className="flex items-center justify-between gap-4 py-3.5"
              >
                <div className="flex items-center gap-3">
                  <span className="tabular-nums text-xs font-medium text-[#B66E43]">
                    0{idx + 1}
                  </span>
                  <span className="text-sm font-medium text-[#1B1917]">
                    {item.stage}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="tabular-nums text-xs text-[#6E655D]">
                    {item.cumulative}% cum.
                  </span>
                  <span className="tabular-nums min-w-[44px] text-right text-sm font-semibold text-[#1B1917]">
                    {item.percentage}
                  </span>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
