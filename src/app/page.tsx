"use client";

import { Header } from "@/components/layout/Header";
import { Rail } from "@/components/layout/Rail";
import { FloatingBackToTop } from "@/components/layout/FloatingBackToTop";
import { HeroSection } from "@/components/sections/HeroSection";
import { DemosSection } from "@/components/sections/DemosSection";
import { HowItWorksSection } from "@/components/sections/HowItWorksSection";
import { PipelinesSection } from "@/components/sections/PipelinesSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { ChangelogSection } from "@/components/sections/ChangelogSection";
import { CtaSection } from "@/components/sections/CtaSection";
import { FooterSection } from "@/components/sections/FooterSection";

export default function HomePage() {
  return (
    <div className="flex min-h-screen bg-dark-surface text-dark-on-surface font-body antialiased selection:bg-dark-primary selection:text-dark-on-primary">
      <Rail />
      <div className="flex-1 flex flex-col">
        <Header />
        <main id="main-content" className="flex-1">
          <HeroSection />
          <DemosSection />
          <HowItWorksSection />
          <PipelinesSection />
          <FaqSection />
          <ChangelogSection />
          <CtaSection />
        </main>
        <FooterSection />
      </div>
      <FloatingBackToTop />
    </div>
  );
}
