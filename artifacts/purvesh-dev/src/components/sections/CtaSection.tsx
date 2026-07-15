import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function CtaSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const innerRef   = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!innerRef.current) return;
    gsap.fromTo(innerRef.current,
      { opacity: 0, y: 60 },
      { opacity: 1, y: 0, duration: 1.2, ease: 'power3.out',
        scrollTrigger: { trigger: innerRef.current, start: 'top 80%' } });
  }, []);

  return (
    <section id="contact" ref={sectionRef}
      className="relative py-32 md:py-48 overflow-hidden bg-pd-brown">

      {/* Blueprint bg */}
      <div className="absolute inset-0 opacity-10 pointer-events-none"
        style={{ backgroundImage: 'radial-gradient(hsl(30 50% 55%) 1px, transparent 1px)', backgroundSize: '28px 28px' }} />

      <div ref={innerRef} className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <p className="text-pd-gold italic font-serif text-xl mb-6">Let's Build Together</p>
        <h2 className="text-5xl md:text-7xl lg:text-8xl font-medium tracking-tight text-white uppercase leading-none mb-10">
          Start a<br />
          <span className="italic font-serif text-pd-gold">Project</span>
        </h2>
        <p className="text-white/50 text-lg md:text-xl max-w-2xl mx-auto mb-14 leading-relaxed">
          Have an idea, a product to build, or a team to join? I'm open to freelance projects, full-time roles, and exciting collaborations.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="mailto:hello@purvesh.dev"
            className="group relative overflow-hidden rounded-full bg-pd-gold px-10 py-4 text-sm tracking-widest text-pd-brown uppercase font-semibold hover:bg-white transition-colors duration-300">
            hello@purvesh.dev
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noreferrer"
            className="group relative overflow-hidden rounded-full border border-white/20 px-10 py-4 text-sm tracking-widest text-white uppercase hover:border-white transition-all duration-300">
            <div className="absolute inset-0 bg-white translate-y-[101%] transition-transform duration-300 ease-out group-hover:translate-y-0" />
            <span className="relative z-10 group-hover:text-pd-brown transition-colors duration-300">LinkedIn →</span>
          </a>
        </div>
      </div>
    </section>
  );
}
