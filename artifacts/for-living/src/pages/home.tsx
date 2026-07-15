import { Hero } from "@/components/sections/Hero";
import { WorkSection } from "@/components/sections/WorkSection";
import { CraftSection } from "@/components/sections/CraftSection";
import { ComplexitySection } from "@/components/sections/ComplexitySection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { CtaSection } from "@/components/sections/CtaSection";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SmoothScroll } from "@/components/SmoothScroll";

export default function HomePage() {
  return (
    <SmoothScroll>
      <div className="bg-fl-sienna min-h-screen font-sans selection:bg-fl-gold selection:text-white">
        <Navbar />
        <main>
          <Hero />
          <WorkSection />
          <CraftSection />
          <ComplexitySection />
          <ServicesSection />
          <AboutSection />
          <CtaSection />
        </main>
        <Footer />
      </div>
    </SmoothScroll>
  );
}
