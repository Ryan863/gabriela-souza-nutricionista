import { ClosingFooter } from "@/components/ClosingFooter";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { HeroSection } from "@/components/HeroSection";
import { LandingAnimations } from "@/components/LandingAnimations";
import { MethodSection } from "@/components/MethodSection";
import { Navbar } from "@/components/Navbar";
import { ProcessSection } from "@/components/ProcessSection";
import { ReviewsAndLocationSection } from "@/components/ReviewsAndLocationSection";
import { SpecialtiesSection } from "@/components/SpecialtiesSection";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <LandingAnimations>
        <main>
          <HeroSection />
          <SpecialtiesSection />
          <MethodSection />
          <ProcessSection />
          <ReviewsAndLocationSection />
        </main>
        <ClosingFooter />
      </LandingAnimations>
      <FloatingWhatsApp />
    </>
  );
}
