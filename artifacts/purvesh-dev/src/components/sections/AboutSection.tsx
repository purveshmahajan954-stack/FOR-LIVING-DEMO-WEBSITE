import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const leftRef    = useRef<HTMLDivElement>(null);
  const rightRef   = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!leftRef.current || !rightRef.current) return;
    gsap.fromTo(leftRef.current,  { opacity: 0, x: -50 }, {
      opacity: 1, x: 0, duration: 1.1, ease: 'power3.out',
      scrollTrigger: { trigger: sectionRef.current, start: 'top 70%' },
    });
    gsap.fromTo(rightRef.current, { opacity: 0, x: 50 }, {
      opacity: 1, x: 0, duration: 1.1, ease: 'power3.out', delay: 0.15,
      scrollTrigger: { trigger: sectionRef.current, start: 'top 70%' },
    });
  }, []);

  return (
    <section id="about" ref={sectionRef}
      className="py-24 md:py-40 bg-pd-sienna border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 items-center">

          {/* Image side */}
          <div ref={leftRef} className="relative">
            <div className="aspect-[4/5] rounded-2xl overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1544725176-7c40e5a71c5e?w=800&h=1000&fit=crop"
                alt="Purvesh"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Floating stat card */}
            <div className="absolute -bottom-6 -right-4 md:-right-10 bg-pd-gold rounded-2xl p-6 shadow-2xl">
              <p className="text-pd-brown text-4xl font-serif font-bold mb-1">5+</p>
              <p className="text-pd-brown/70 text-sm tracking-widest uppercase">Years Building</p>
            </div>
          </div>

          {/* Text side */}
          <div ref={rightRef}>
            <p className="text-pd-gold text-sm tracking-widest uppercase mb-4">About Me</p>
            <h2 className="text-4xl md:text-5xl text-white font-medium tracking-tight mb-8 leading-tight">
              The Engineer<br />
              <span className="italic font-serif text-pd-gold">Behind the Code</span>
            </h2>
            <p className="text-white/60 text-lg leading-relaxed mb-6">
              I'm Purvesh — a full-stack developer with a designer's eye and an engineer's precision. I've spent the last 5 years building products that people love to use, from early-stage startups to scale.
            </p>
            <p className="text-white/60 text-lg leading-relaxed mb-10">
              Based in India, working globally. I believe great software is the intersection of clear thinking, careful craft, and an obsessive commitment to the user's experience.
            </p>

            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-white/10">
              {[
                { num: '40+',  label: 'Projects Shipped' },
                { num: '20+',  label: 'Happy Clients' },
                { num: '5★',   label: 'Avg. Rating' },
              ].map(({ num, label }) => (
                <div key={label}>
                  <p className="text-white text-3xl font-serif font-bold mb-1">{num}</p>
                  <p className="text-white/40 text-xs tracking-widest uppercase">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
