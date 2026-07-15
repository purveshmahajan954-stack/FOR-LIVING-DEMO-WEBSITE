import { Navbar }            from '@/components/Navbar';
import { Hero }              from '@/components/sections/Hero';
import { GalleryReveal }     from '@/components/sections/GalleryReveal';
import { WorkSection }       from '@/components/sections/WorkSection';
import { SkillsSection }     from '@/components/sections/SkillsSection';
import { PhilosophySection } from '@/components/sections/PhilosophySection';
import { ServicesSection }   from '@/components/sections/ServicesSection';
import { AboutSection }      from '@/components/sections/AboutSection';
import { CtaSection }        from '@/components/sections/CtaSection';
import { Footer }            from '@/components/Footer';

export function HomePage() {
  return (
    <main className="bg-pd-sienna overflow-x-hidden">
      <Navbar />
      <Hero />
      <GalleryReveal />
      <WorkSection />
      <SkillsSection />
      <PhilosophySection />
      <ServicesSection />
      <AboutSection />
      <CtaSection />
      <Footer />
    </main>
  );
}
