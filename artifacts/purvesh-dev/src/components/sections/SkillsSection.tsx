import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const STACK = [
  { name: 'React',       icon: '⚛️', level: 95 },
  { name: 'TypeScript',  icon: '🔷', level: 92 },
  { name: 'Node.js',     icon: '🟢', level: 88 },
  { name: 'Next.js',     icon: '◆',  level: 90 },
  { name: 'PostgreSQL',  icon: '🐘', level: 82 },
  { name: 'GraphQL',     icon: '◈',  level: 78 },
  { name: 'Docker',      icon: '🐳', level: 75 },
  { name: 'Tailwind',    icon: '💨', level: 96 },
  { name: 'GSAP',        icon: '🎞️', level: 85 },
  { name: 'Figma',       icon: '🎨', level: 80 },
  { name: 'AWS',         icon: '☁️', level: 72 },
  { name: 'React Native',icon: '📱', level: 80 },
];

export function SkillsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef   = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current || !titleRef.current) return;

    gsap.fromTo(titleRef.current,
      { opacity: 0, y: 40 },
      { opacity: 1, y: 0, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: titleRef.current, start: 'top 80%' } });

    const cards = sectionRef.current.querySelectorAll('.skill-card');
    gsap.fromTo(cards,
      { opacity: 0, y: 50, scale: 0.95 },
      { opacity: 1, y: 0, scale: 1, duration: 0.7, stagger: 0.06, ease: 'power3.out',
        scrollTrigger: { trigger: cards[0], start: 'top 85%' } });

    // Animate progress bars
    const bars = sectionRef.current.querySelectorAll<HTMLElement>('.skill-bar-fill');
    bars.forEach((bar) => {
      const target = bar.dataset.level || '0';
      gsap.fromTo(bar,
        { width: '0%' },
        { width: `${target}%`, duration: 1.2, ease: 'power3.out',
          scrollTrigger: { trigger: bar, start: 'top 90%' } });
    });
  }, []);

  return (
    <section id="skills" ref={sectionRef} className="py-24 md:py-40 bg-pd-cream">
      <div className="max-w-7xl mx-auto px-6">
        <div ref={titleRef} className="mb-16 md:mb-24">
          <p className="text-pd-gold text-sm tracking-widest uppercase mb-3">Expertise</p>
          <h2 className="text-4xl md:text-6xl text-pd-brown font-medium tracking-tight">Tech Stack</h2>
        </div>

        {/* Map line — Italy-style but India-vibes — replaced with an abstract grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 md:gap-6">
          {STACK.map((s) => (
            <div key={s.name} className="skill-card group bg-white/60 backdrop-blur rounded-2xl p-6 border border-pd-beige hover:border-pd-gold transition-all duration-300 hover:shadow-lg">
              <div className="text-3xl mb-3">{s.icon}</div>
              <p className="text-pd-brown font-semibold text-sm tracking-wide mb-3">{s.name}</p>
              <div className="h-1 bg-pd-beige rounded-full overflow-hidden">
                <div
                  className="skill-bar-fill h-full bg-pd-gold rounded-full"
                  data-level={s.level}
                  style={{ width: '0%' }}
                />
              </div>
              <p className="text-pd-gold text-xs mt-2">{s.level}%</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
