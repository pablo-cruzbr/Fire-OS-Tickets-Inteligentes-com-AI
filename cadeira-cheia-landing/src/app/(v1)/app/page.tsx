import type { Metadata } from "next";
import { appMeta } from "@/features/app-page/content";
import { AppCtaSection } from "@/features/app-page/sections/AppCtaSection";
import { AppHeroSection } from "@/features/app-page/sections/AppHeroSection";
import { BarberSection } from "@/features/app-page/sections/BarberSection";
import { ClientSection } from "@/features/app-page/sections/ClientSection";
import { InstallSection } from "@/features/app-page/sections/InstallSection";
import { WhiteLabelSection } from "@/features/app-page/sections/WhiteLabelSection";

export const metadata: Metadata = {
  title: appMeta.title,
  description: appMeta.description,
  alternates: { canonical: "/app" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: "Cortaí",
    url: "/app",
    title: `${appMeta.title} · Cortaí`,
    description: appMeta.description,
    images: ["/images/barber-smile.webp"],
  },
};

export default function AppPage() {
  return (
    <>
      <AppHeroSection />
      <BarberSection />
      <ClientSection />
      <WhiteLabelSection />
      <InstallSection />
      <AppCtaSection />
    </>
  );
}
