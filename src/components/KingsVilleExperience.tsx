"use client";

import { useState } from "react";
import Navbar from "./Navbar";
import HeroSection from "./HeroSection";
import FloorPlanExplorer from "./FloorPlanExplorer";
import ClubhouseSection from "./ClubhouseSection";
import SpecificationsSection from "./SpecificationsSection";
import LocationFooterSection from "./LocationFooterSection";
import VisitModal from "./VisitModal";

export default function KingsVilleExperience() {
  const [visitModalOpen, setVisitModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#FFFCFA] text-[#1B1917]">
      <Navbar onOpenVisitModal={() => setVisitModalOpen(true)} />
      <main>
        <HeroSection onOpenVisitModal={() => setVisitModalOpen(true)} />
        <FloorPlanExplorer />
        <ClubhouseSection />
        <SpecificationsSection />
      </main>
      <LocationFooterSection onOpenVisitModal={() => setVisitModalOpen(true)} />
      <VisitModal
        open={visitModalOpen}
        onClose={() => setVisitModalOpen(false)}
      />
    </div>
  );
}
