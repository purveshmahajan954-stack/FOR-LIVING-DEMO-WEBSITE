import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const PRINCIPLES = [
  {
    num: '01',
    title: 'Performance First',
    body: 'Every millisecond counts. I obsess over bundle sizes, render cycles, and network waterfalls — because fast is a feature.',
  },
  {
    num: '02',
    title: 'Design Precision',
    body: 'Pixel-perfect is not perfectionism, it is respect for the user. Interfaces should feel inevitable, not assembled.',
  },
  {
    num: '03',
    title: 'Scalable Architecture',
    body: 'Code written for today must breathe tomorrow. Clean abstractions, clear boundaries, and patterns that grow with the product.',
  },
  {
    num: '04',
    title: 'Shipping with Intention',
    body: 'Great products are carved, not accumulated. I cut what does not serve the user and polish what does — then ship.',
  },
];

export function PhilosophySection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const items = sectionRef.current.querySelectorAll('.principle-item');
    items.forEach((el) => {
      gsap.fromTo(el,
        { opacity: 0, x: -40 },
        { opacity: 1, x: 0, duration: 1, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 80%' } });
    });
  }, []);

  return (
    <section id="philosophy" ref={sectionRef}
      className="relative py-24 md:py-40 overflow-hidden"
      style={{ backgroundColor: 'hsl(25 80% 8%)' }}>

      {/* Subtle grid texture */}
      <div className="absolute inset-0 opacity-[0.04]"
        style={{ backgroundImage: 'linear-gradient(hsl(30 50% 55%) 1px, transparent 1px), linear-gradient(90deg, hsl(30 50% 55%) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="mb-16 md:mb-24">
          <p className="text-pd-gold text-sm tracking-widest uppercase mb-3">How I Work</p>
          <h2 className="text-4xl md:text-6xl text-white font-medium tracking-tight">Philosophy</h2>
        </div>

        <div className="space-y-0 divide-y divide-white/10">
          {PRINCIPLES.map((p) => (
            <div key={p.num} className="principle-item group flex flex-col md:flex-row gap-6 md:gap-20 py-12 md:py-16 hover:bg-white/[0.02] transition-colors px-2 -mx-2 rounded-xl">
              <div className="flex-shrink-0 md:w-24">
                <span className="text-pd-gold font-mono text-sm tracking-widest">{p.num}</span>
              </div>
              <div className="flex-1">
                <h3 className="text-white text-2xl md:text-3xl font-medium mb-4">{p.title}</h3>
                <p className="text-white/50 text-lg leading-relaxed max-w-2xl">{p.body}</p>
              </div>
              <div className="flex-shrink-0 self-center">
                <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white/20 group-hover:border-pd-gold group-hover:text-pd-gold transition-all">
                  →
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
