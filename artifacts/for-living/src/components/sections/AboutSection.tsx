import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function AboutSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current || !textRef.current) return;

    gsap.fromTo(
      textRef.current,
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: textRef.current,
          start: "top 80%",
        }
      }
    );
  }, []);

  return (
    <section id="about" ref={sectionRef} className="bg-fl-beige py-24 md:py-40">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="aspect-[4/5] rounded-2xl overflow-hidden relative z-10 w-4/5">
              <img 
                src="https://cdn.prod.website-files.com/696a99fdabc03596762256a7/69df78afeb620db7a6f5ba45_HOME%20-%20MILANO%20DAL%202010.avif" 
                alt="Milano Architecture" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute bottom-8 right-0 aspect-[3/4] w-2/3 rounded-2xl overflow-hidden z-20 shadow-2xl translate-y-1/4">
              <img 
                src="https://cdn.prod.website-files.com/696a99fdabc03596762256a7/6972130068f0cd1f10afbf66_Founders.avif" 
                alt="Founders" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          
          <div ref={textRef} className="lg:pl-12 pt-24 lg:pt-0">
            <h2 className="text-fl-gold text-lg font-serif italic mb-6">Milano, dal 2010</h2>
            <p className="text-2xl md:text-4xl text-fl-brown font-medium leading-tight mb-8">
              FOR LIVING was founded by Paolo Curzi and Elena Canepa in 2010 in Milan. Born from a passion for extraordinary craftsmanship and architectural excellence.
            </p>
            <a href="#" className="group inline-flex items-center gap-4 text-fl-brown uppercase tracking-widest text-sm font-medium">
              <span className="relative overflow-hidden">
                <span className="inline-block transition-transform duration-300 group-hover:-translate-y-full">Meet the team</span>
                <span className="absolute left-0 top-0 inline-block translate-y-full transition-transform duration-300 group-hover:translate-y-0 text-fl-gold">Meet the team</span>
              </span>
              <span className="transition-transform duration-300 group-hover:translate-x-2">→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
