import HeroSection from "@/sections/HeroSection";
import VisionSection from "@/sections/VisionSection";
import LiveProductsSection from "@/sections/LiveProductsSection";
import ResearchPipeline from "@/sections/ResearchPipeline";
import VisionTimeline from "@/sections/VisionTimeline";
import ImpactSection from "@/sections/ImpactSection";
import { useEffect } from "react";

export default function HomePage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main>
      <HeroSection />
      <VisionSection />
      <LiveProductsSection />
      <ResearchPipeline />
      <VisionTimeline />
      <ImpactSection />
    </main>
  );
}
