"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";

interface NavbarProps {
  onOpenVisitModal: () => void;
}

const NAV_LINKS = [
  { href: "#floor-plans", label: "Floor Plans" },
  { href: "#clubhouse", label: "Clubhouse" },
];

export default function Navbar({ onOpenVisitModal }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#1B1917]/10 bg-[#FFFCFA]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-10">
        <a
          href="#"
          className="flex items-center gap-2.5 text-[15px] font-semibold tracking-[-0.02em] text-[#1B1917]"
        >
          <span
            aria-hidden="true"
            className="inline-block h-2 w-2 rounded-full bg-[#B66E43]"
          />
          <span>KingsVille Phase 2</span>
        </a>

        {/* Desktop navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="inline-flex min-h-[44px] items-center text-sm font-medium text-[#6E655D] transition-colors hover:text-[#1B1917]"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={onOpenVisitModal}
            className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#1B1917] px-5 text-sm font-medium text-[#FFFCFA] transition-colors hover:bg-[#B66E43] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B66E43]"
          >
            Book Visit
          </button>
        </nav>

        {/* Mobile actions */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={onOpenVisitModal}
            className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#1B1917] px-4 text-xs font-medium tracking-wide text-[#FFFCFA] transition-colors hover:bg-[#B66E43]"
          >
            Book Visit
          </button>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-[#1B1917]/10 bg-[#F7F2EC] text-[#1B1917] transition-colors hover:border-[#1B1917]/30"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-[#1B1917]/10 bg-[#FFFCFA] px-4 py-4 md:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            <a
              href="#floor-plans"
              onClick={handleLinkClick}
              className="flex min-h-[44px] items-center justify-between border-b border-[#1B1917]/10 py-2 text-sm font-medium text-[#1B1917]"
            >
              <span>Floor Plans &amp; Master Layout</span>
              <span className="text-xs text-[#6E655D]">01</span>
            </a>
            <a
              href="#clubhouse"
              onClick={handleLinkClick}
              className="flex min-h-[44px] items-center justify-between border-b border-[#1B1917]/10 py-2 text-sm font-medium text-[#1B1917]"
            >
              <span>The KingsVille Club &amp; Amenities</span>
              <span className="text-xs text-[#6E655D]">02</span>
            </a>
            <a
              href="#specifications"
              onClick={handleLinkClick}
              className="flex min-h-[44px] items-center justify-between border-b border-[#1B1917]/10 py-2 text-sm font-medium text-[#1B1917]"
            >
              <span>Specifications &amp; Payment Plan</span>
              <span className="text-xs text-[#6E655D]">03</span>
            </a>
            <a
              href="#location"
              onClick={handleLinkClick}
              className="flex min-h-[44px] items-center justify-between py-2 text-sm font-medium text-[#1B1917]"
            >
              <span>Location &amp; RERA</span>
              <span className="text-xs text-[#6E655D]">04</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
