import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const SERVICES = [
  {
    num: '01 / Frontend',
    title: 'Interface Engineering',
    body: 'React, Next.js, animations, and design systems — I craft interfaces that are fast, accessible, and delightful.',
    img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=1000&fit=crop',
  },
  {
    num: '02 / Backend',
    title: 'API & Systems',
    body: 'Node.js, PostgreSQL, and cloud infrastructure built to handle real load and grow with your product.',
    img: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&h=1000&fit=crop',
  },
  {
    num: '03 / Full Stack',
    title: 'End-to-End Products',
    body: 'From database schema to pixel-perfect UI — complete digital products delivered with intention and precision.',
    img: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800&h=1000&fit=crop',
  },
];

export function ServicesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef   = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!titleRef.current) return;
    gsap.fromTo(titleRef.current,
      { opacity: 0, y: 40 },
      { opacity: 1, y: 0, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: titleRef.current, start: 'top 80%' } });

    const cards = sectionRef.current?.querySelectorAll('.srv-card') ?? [];
    gsap.fromTo(cards,
      { y: 80, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, stagger: 0.18, ease: 'power3.out',
        scrollTrigger: { trigger: cards[0], start: 'top 80%' } });
  }, []);

  return (
    <section id="services" ref={sectionRef} className="py-24 md:py-40 bg-pd-cream">
      <div className="max-w-7xl mx-auto px-6">
        <div ref={titleRef} className="mb-16 md:mb-24">
          <p className="text-pd-gold text-sm tracking-widest uppercase mb-3">What I Do</p>
          <h2 className="text-4xl md:text-6xl text-pd-brown font-medium tracking-tight">Services</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {SERVICES.map((s) => (
            <div key={s.num} className="srv-card group relative aspect-[3/4] overflow-hidden rounded-2xl cursor-pointer">
              <div className="absolute inset-0 bg-pd-sienna z-0" />
              <img src={s.img} alt={s.title}
                className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-pd-brown/90 via-pd-brown/20 to-transparent z-[1]" />
              <div className="relative z-10 h-full p-8 flex flex-col justify-between">
                <span className="text-pd-gold text-xs tracking-widest uppercase font-medium">{s.num}</span>
                <div>
                  <h3 className="text-white text-2xl font-medium mb-3 leading-tight">{s.title}</h3>
                  <p className="text-white/60 text-sm leading-relaxed mb-5">{s.body}</p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white group-hover:bg-white group-hover:text-pd-brown transition-all">
                      →
                    </div>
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
