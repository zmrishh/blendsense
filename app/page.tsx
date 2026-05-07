import type { Metadata } from "next";
import { Hero } from "@/components/landing/hero";
import { SocialProof } from "@/components/landing/social-proof";
import { Features } from "@/components/landing/features";
import { HeatmapDemo } from "@/components/landing/heatmap-demo";
import { LightingSection } from "@/components/landing/lighting-section";
import { CreatorSection } from "@/components/landing/creator-section";
import { Testimonials } from "@/components/landing/testimonials";
import { PricingPreview } from "@/components/landing/pricing-preview";
import { APP_NAME, APP_DESCRIPTION, APP_URL } from "@/lib/constants";

export const metadata: Metadata = {
  title: `${APP_NAME} — Professional AI Makeup Analysis`,
  description: APP_DESCRIPTION,
  alternates: { canonical: APP_URL },
};

export default function LandingPage() {
  return (
    <>
      <Hero />
      <SocialProof />
      <Features />
      <HeatmapDemo />
      <LightingSection />
      <CreatorSection />
      <Testimonials />
      <PricingPreview />
    </>
  );
}
