"use client";

import { useEffect, useState } from "react";
import { MessageCircle, X } from "lucide-react";
import { buildWhatsAppUrl } from "@/data/project";

interface VisitModalProps {
  open: boolean;
  onClose: () => void;
}

const VILLA_OPTIONS = ["3 BHK", "4 BHK", "Type A+"] as const;
const DAY_OPTIONS = [
  "This Weekend",
  "Tomorrow",
  "Weekday Morning",
  "Weekday Evening",
] as const;

export default function VisitModal({ open, onClose }: VisitModalProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [villaType, setVillaType] =
    useState<(typeof VILLA_OPTIONS)[number]>("4 BHK");
  const [preferredDay, setPreferredDay] =
    useState<(typeof DAY_OPTIONS)[number]>("This Weekend");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();

    if (!trimmedName || !trimmedPhone) {
      setErrorMessage("Please enter your name and phone number.");
      return;
    }

    setErrorMessage("");
    const message = [
      "Private Site Visit Request — Darshanam KingsVille Phase 2",
      `Name: ${trimmedName}`,
      `Phone: ${trimmedPhone}`,
      `Preferred Villa Type: ${villaType}`,
      `Preferred Day: ${preferredDay}`,
    ].join("\n");

    window.open(buildWhatsAppUrl(message), "_blank", "noopener,noreferrer");
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="visit-modal-title"
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#1B1917]/60 p-0 backdrop-blur-sm sm:items-center sm:p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-t-2xl border border-[#1B1917]/10 bg-[#FFFCFA] p-6 sm:rounded-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#1B1917]/10 pb-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#B66E43]">
              PRIVATE SHOWCASE
            </p>
            <h2
              id="visit-modal-title"
              className="mt-1 text-2xl font-semibold tracking-[-0.02em] text-[#1B1917]"
            >
              Book Private Visit
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close site visit modal"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-[#1B1917]/10 text-[#6E655D] transition-colors hover:text-[#1B1917]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label
              htmlFor="visit-name"
              className="block text-xs font-medium text-[#1B1917]"
            >
              Full Name
            </label>
            <input
              id="visit-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Aarav Patel"
              className="mt-1.5 min-h-[46px] w-full rounded-xl border border-[#1B1917]/15 bg-[#F7F2EC]/50 px-3.5 text-sm text-[#1B1917] placeholder:text-[#6E655D]/60 focus:border-[#B66E43] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="visit-phone"
              className="block text-xs font-medium text-[#1B1917]"
            >
              Phone Number
            </label>
            <input
              id="visit-phone"
              type="tel"
              inputMode="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+91 98XXX XXXXX"
              className="tabular-nums mt-1.5 min-h-[46px] w-full rounded-xl border border-[#1B1917]/15 bg-[#F7F2EC]/50 px-3.5 text-sm text-[#1B1917] placeholder:text-[#6E655D]/60 focus:border-[#B66E43] focus:outline-none"
            />
          </div>

          <div>
            <span
              id="visit-villa-type-label"
              className="block text-xs font-medium text-[#1B1917]"
            >
              Preferred Villa Type
            </span>
            <div
              role="group"
              aria-labelledby="visit-villa-type-label"
              className="mt-1.5 grid grid-cols-3 gap-2"
            >
              {VILLA_OPTIONS.map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setVillaType(option)}
                  className={`min-h-[44px] rounded-xl border text-xs font-medium transition-colors ${
                    villaType === option
                      ? "border-[#1B1917] bg-[#1B1917] text-[#FFFCFA]"
                      : "border-[#1B1917]/15 bg-[#F7F2EC]/50 text-[#6E655D] hover:text-[#1B1917]"
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label
              htmlFor="visit-day"
              className="block text-xs font-medium text-[#1B1917]"
            >
              Preferred Day
            </label>
            <select
              id="visit-day"
              value={preferredDay}
              onChange={(e) =>
                setPreferredDay(e.target.value as (typeof DAY_OPTIONS)[number])
              }
              className="mt-1.5 min-h-[46px] w-full rounded-xl border border-[#1B1917]/15 bg-[#F7F2EC]/50 px-3.5 text-sm text-[#1B1917] focus:border-[#B66E43] focus:outline-none"
            >
              {DAY_OPTIONS.map((day) => (
                <option key={day} value={day}>
                  {day}
                </option>
              ))}
            </select>
          </div>

          {errorMessage && (
            <p role="alert" className="text-xs font-medium text-[#B66E43]">
              {errorMessage}
            </p>
          )}

          <button
            type="submit"
            className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#B66E43] px-6 text-sm font-medium text-[#FFFCFA] transition-colors hover:bg-[#9E5B34]"
          >
            <MessageCircle className="h-4 w-4" />
            <span>Continue to WhatsApp</span>
          </button>
        </form>
      </div>
    </div>
  );
}
