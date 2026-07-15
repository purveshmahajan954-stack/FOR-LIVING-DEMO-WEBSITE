import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const services = [
  {
    title: "Commercial Living",
    category: "01 / Office & Retail"
  },
  {
    title: "Residential Living",
    category: "02 / Private Homes"
  },
  {
    title: "Marine Living",
    category: "03 / Yachts"
  }
];

export function ServicesSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current || !cardsRef.current) return;

    const cards = cardsRef.current.querySelectorAll('.service-card');

    gsap.fromTo(
      cards,
      { y: 100, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        stagger: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: cardsRef.current,
          start: "top 75%",
        }
      }
    );
  }, []);

  return (
    <section id="services" ref={sectionRef} className="bg-fl-cream py-24 md:py-40">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 md:mb-24">
          <h2 className="text-4xl md:text-6xl text-fl-brown font-medium tracking-tight">
            Services
          </h2>
        </div>

        <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {services.map((service, i) => (
            <div key={i} className="service-card group relative aspect-[3/4] overflow-hidden rounded-2xl cursor-pointer">
              <div className="absolute inset-0 bg-fl-sienna z-0" />
              <img 
                src="https://cdn.prod.website-files.com/696a99fdabc03596762256a7/6972130068f0cd1f10afbf6f_bg-marble.avif" 
                alt="Marble background" 
                className="absolute inset-0 w-full h-full object-cover opacity-40 mix-blend-overlay group-hover:scale-105 transition-transform duration-700"
              />
              <div className="relative z-10 h-full p-8 flex flex-col justify-between">
                <span className="text-fl-gold text-sm tracking-widest uppercase font-medium">
                  {service.category}
                </span>
                <div className="flex items-end justify-between">
                  <h3 className="text-white text-3xl font-medium w-2/3 leading-tight">
                    {service.title}
                  </h3>
                  <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white group-hover:bg-white group-hover:text-fl-brown transition-all">
                    →
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
