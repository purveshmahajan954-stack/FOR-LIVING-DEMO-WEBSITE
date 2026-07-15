import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const steps = [
  {
    num: "01",
    title: "Smarter Design, Better Performance",
    desc: "We bridge your architectural vision with buildable, high-performance solutions."
  },
  {
    num: "02",
    title: "Precision Across Every Detail",
    desc: "From custom joinery to bespoke fabrics, we manage every element with exacting standards."
  },
  {
    num: "03",
    title: "Seamless Project Coordination",
    desc: "Our team orchestrates all trades, suppliers, and timelines for a frictionless build."
  },
  {
    num: "04",
    title: "Delivered On Time, On Budget",
    desc: "We take accountability seriously — delivering masterpiece results without surprises."
  }
];

export function ComplexitySection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const stepsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current || !stepsRef.current) return;

    const cards = stepsRef.current.querySelectorAll('.complexity-step');

    cards.forEach((card, i) => {
      gsap.fromTo(
        card,
        { x: 100, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: card,
            start: "top 85%",
          }
        }
      );
    });
  }, []);

  return (
    <section ref={sectionRef} className="relative bg-[#2A1508] text-white py-24 md:py-40">
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
        <img 
          src="https://cdn.prod.website-files.com/696a99fdabc03596762256a7/69739db4b9f481ac3beac2d9_f17312a60d6358b8e31b985822257597_bg-complexity.avif" 
          alt="Architectural texture" 
          className="w-full h-full object-cover grayscale"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <h2 className="text-4xl md:text-6xl font-medium tracking-tight mb-20 max-w-2xl text-fl-beige">
          We handle all the complexity
        </h2>

        <div ref={stepsRef} className="flex flex-col md:w-2/3 ml-auto space-y-8">
          {steps.map((step, i) => (
            <div key={i} className="complexity-step border-b border-white/10 pb-8 group">
              <div className="flex flex-col md:flex-row gap-6 md:gap-12">
                <div className="text-fl-gold text-lg md:text-xl font-medium font-serif w-12 flex-shrink-0">
                  {step.num}
                </div>
                <div>
                  <h3 className="text-2xl md:text-3xl font-medium mb-4 group-hover:text-fl-gold transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-white/60 text-lg leading-relaxed max-w-xl">
                    {step.desc}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
