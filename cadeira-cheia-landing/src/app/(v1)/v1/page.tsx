import type { Metadata } from "next";
import { AgendaSection } from "@/features/landing/sections/AgendaSection";
import { FaqSection } from "@/features/landing/sections/FaqSection";
import { FeaturesSection } from "@/features/landing/sections/FeaturesSection";
import { FinalCtaSection } from "@/features/landing/sections/FinalCtaSection";
import { HeroSection } from "@/features/landing/sections/HeroSection";
import { HowItWorksSection } from "@/features/landing/sections/HowItWorksSection";
import { PersonasSection } from "@/features/landing/sections/PersonasSection";
import { PricingSection } from "@/features/landing/sections/PricingSection";
import { ProblemSection } from "@/features/landing/sections/ProblemSection";

export const metadata: Metadata = {
  title: "Versão 1",
  alternates: { canonical: "/" },
  robots: { index: false, follow: true },
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ProblemSection />
      <HowItWorksSection />
      <AgendaSection />
      <FeaturesSection />
      <PersonasSection />
      <PricingSection />
      <FaqSection />
      <FinalCtaSection />
    </>
  );
}
