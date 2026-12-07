import { v2Photo } from "@/features/v2/photos";
import { AgendaV2 } from "@/features/v2/sections/AgendaV2";
import { FaqV2 } from "@/features/v2/sections/FaqV2";
import { FeaturesBentoV2 } from "@/features/v2/sections/FeaturesBentoV2";
import { FinalCtaV2 } from "@/features/v2/sections/FinalCtaV2";
import { GalleryV2 } from "@/features/v2/sections/GalleryV2";
import { HeroV2 } from "@/features/v2/sections/HeroV2";
import { HowItWorksV2 } from "@/features/v2/sections/HowItWorksV2";
import { MomentV2 } from "@/features/v2/sections/MomentV2";
import { MarqueeV2 } from "@/features/v2/sections/MarqueeV2";
import { PricingV2 } from "@/features/v2/sections/PricingV2";
import { ProblemV2 } from "@/features/v2/sections/ProblemV2";

export default function HomeV2Page() {
  return (
    <>
      <HeroV2 />
      <MarqueeV2 />
      <MomentV2 />
      <ProblemV2 />
      <HowItWorksV2 />
      <GalleryV2 />
      <AgendaV2 />
      <FeaturesBentoV2 />
      <PricingV2 backdrop={v2Photo("interior-warm")} />
      <FaqV2 />
      <FinalCtaV2 />
    </>
  );
}
