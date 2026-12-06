import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { TrustStrip } from "@/components/TrustStrip";
import { IntelligenceLayerSection } from "@/components/IntelligenceLayerSection";
import { CapabilitiesSection } from "@/components/CapabilitiesSection";
import { RoiBannerSection } from "@/components/RoiBannerSection";
import { SolutionsSection } from "@/components/SolutionsSection";
import { FaqSection } from "@/components/FaqSection";
import { EngineeringTrustStrip } from "@/components/ui/engineering-trust-strip";
import { FeaturedCtaSection } from "@/components/FeaturedCtaSection";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F6F5EF] text-[#181B22]">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <TrustStrip />
        <IntelligenceLayerSection />
        <CapabilitiesSection />
        <RoiBannerSection />
        <SolutionsSection />
        <FaqSection />
        <EngineeringTrustStrip compact showSectorProof />
        <FeaturedCtaSection />
      </main>
      <Footer />
    </div>
  );
}
