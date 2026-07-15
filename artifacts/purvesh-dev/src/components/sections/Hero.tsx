import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const FEAT_IMGS = [
  'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&h=400&fit=crop',
  'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=400&h=400&fit=crop',
  'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=400&h=400&fit=crop',
];

export function Hero() {
  const heroRef    = useRef<HTMLDivElement>(null);
  const bgRef      = useRef<HTMLImageElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const monogramRef = useRef<HTMLDivElement>(null);
  const taglineRef = useRef<HTMLParagraphElement>(null);
  const line1Ref   = useRef<HTMLDivElement>(null);
  const line2Ref   = useRef<HTMLDivElement>(null);
  const subtextRef = useRef<HTMLParagraphElement>(null);
  const btnRef     = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (!heroRef.current) return;

    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    gsap.set(
      [monogramRef.current, taglineRef.current, line1Ref.current,
       line2Ref.current, subtextRef.current, btnRef.current],
      { opacity: 0, y: 20 }
    );

    tl
      .to(monogramRef.current, { opacity: 1, y: 0, duration: 0.7 }, 0.1)
      .to(taglineRef.current,  { opacity: 1, y: 0, duration: 0.7 }, 0.3)
      .to(line1Ref.current,    { opacity: 1, y: 0, duration: 0.9 }, 0.55)
      .to(line2Ref.current,    { opacity: 1, y: 0, duration: 0.9 }, 0.73)
      .to(subtextRef.current,  { opacity: 1, y: 0, duration: 0.8 }, 1.0)
      .to(btnRef.current,      { opacity: 1, y: 0, duration: 0.7 }, 1.2);

    gsap.fromTo('.hero-feat',
      { opacity: 0, y: 40 },
      { opacity: 1, y: 0, duration: 0.9, stagger: 0.12, ease: 'power3.out', delay: 1.35 }
    );

    if (bgRef.current) {
      gsap.to(bgRef.current, {
        yPercent: 30, ease: 'none',
        scrollTrigger: { trigger: heroRef.current, start: 'top top', end: 'bottom top', scrub: true },
      });
    }
    if (contentRef.current) {
      gsap.to(contentRef.current, {
        opacity: 0, y: -40, scale: 0.97,
        scrollTrigger: { trigger: heroRef.current, start: '10% top', end: '50% top', scrub: true },
      });
    }

    return () => { tl.kill(); ScrollTrigger.getAll().forEach((t) => t.kill()); };
  }, []);

  return (
    <section id="home" ref={heroRef}
      className="relative min-h-[100dvh] flex flex-col justify-center items-center overflow-hidden bg-pd-sienna pt-24 pb-32">

      {/* Blueprint bg */}
      <div className="absolute inset-0 w-full h-[120%] -top-[10%] z-0 pointer-events-none opacity-20">
        <img ref={bgRef}
          src="https://cdn.prod.website-files.com/696a99fdabc03596762256a7/69a0697272672ad6f739cc43_218ac1824fb29d1b75c0f23b7d8cadb3_hero_line_bg_test.webp"
          alt="" className="w-full h-full object-cover" />
      </div>

      {/* Content */}
      <div ref={contentRef} className="relative z-10 max-w-7xl mx-auto px-6 w-full flex flex-col items-center text-center">
        {/* Monogram */}
        <div ref={monogramRef} className="mb-5 w-16 h-16 rounded-2xl bg-pd-gold/20 border border-pd-gold/40 flex items-center justify-center">
          <span className="font-serif text-2xl font-bold text-pd-gold">P</span>
        </div>

        <p ref={taglineRef} className="text-pd-gold italic text-xl font-serif tracking-wide mb-8">
          Made with Passion
        </p>

        <h1 className="text-4xl md:text-6xl lg:text-[7vw] leading-[1.05] uppercase tracking-tighter text-white font-medium mb-8">
          <div ref={line1Ref} className="block">THE CRAFT OF CODE &amp;</div>
          <div ref={line2Ref} className="block">THE ART OF EXPERIENCE</div>
        </h1>

        <p ref={subtextRef} className="max-w-2xl text-white/65 text-lg md:text-xl leading-relaxed mb-12">
          I build elegant, high-performance digital products — from pixel-perfect interfaces to robust backend systems.
        </p>

        <a ref={btnRef} href="#work"
          className="group relative overflow-hidden rounded-full border border-white/30 px-10 py-4 text-sm tracking-widest text-white uppercase transition-all hover:border-white">
          <div className="absolute inset-0 bg-white translate-y-[101%] transition-transform duration-300 ease-out group-hover:translate-y-0" />
          <span className="relative z-10 group-hover:text-pd-brown transition-colors duration-300">View My Work</span>
        </a>
      </div>

      {/* Feature images */}
      <div className="relative z-20 max-w-5xl mx-auto px-6 w-full flex justify-center gap-4 md:gap-8 mt-20">
        {FEAT_IMGS.map((src, i) => (
          <div key={i}
            className={`hero-feat w-24 h-24 md:w-40 md:h-40 rounded-xl overflow-hidden shadow-2xl ${i === 1 ? 'md:-translate-y-8' : ''}`}>
            <img src={src} alt="" className="w-full h-full object-cover" />
          </div>
        ))}
      </div>
    </section>
  );
}
