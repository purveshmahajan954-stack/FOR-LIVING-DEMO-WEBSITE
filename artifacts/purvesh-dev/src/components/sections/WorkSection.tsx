import { useEffect, useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, FreeMode } from 'swiper/modules';
import 'swiper/css';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const PROJECTS = [
  { title: 'E-Commerce Platform',  tag: 'Full Stack',   img: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800&h=600&fit=crop' },
  { title: 'SaaS Dashboard',       tag: 'React / Node', img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop' },
  { title: 'Mobile Banking App',   tag: 'React Native', img: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&h=600&fit=crop' },
  { title: 'AI Content Studio',    tag: 'Next.js / AI', img: 'https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=800&h=600&fit=crop' },
  { title: 'Real-time Collab Tool',tag: 'WebSockets',   img: 'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=800&h=600&fit=crop' },
  { title: 'Design System Library',tag: 'TypeScript',   img: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=800&h=600&fit=crop' },
];

export function WorkSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headRef    = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!headRef.current) return;
    gsap.fromTo(headRef.current,
      { opacity: 0, y: 40 },
      { opacity: 1, y: 0, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: headRef.current, start: 'top 80%' } });
  }, []);

  return (
    <section id="work" ref={sectionRef} className="py-24 md:py-40 overflow-hidden bg-pd-sienna">
      <div className="max-w-7xl mx-auto px-6 mb-14" ref={headRef}>
        <div className="flex flex-col md:flex-row justify-between items-end gap-4">
          <div>
            <p className="text-pd-gold text-sm tracking-widest uppercase mb-3">Selected Work</p>
            <h2 className="text-4xl md:text-6xl text-white font-medium tracking-tight">Projects</h2>
          </div>
          <a href="#contact" className="text-sm text-white/50 tracking-widest uppercase hover:text-pd-gold transition-colors">
            All Projects →
          </a>
        </div>
      </div>

      <Swiper
        modules={[Autoplay, FreeMode]}
        slidesPerView="auto"
        spaceBetween={20}
        freeMode
        autoplay={{ delay: 0, disableOnInteraction: false }}
        speed={6000}
        loop
        className="!overflow-visible"
      >
        {[...PROJECTS, ...PROJECTS].map((p, i) => (
          <SwiperSlide key={i} style={{ width: 340 }}>
            <div className="group relative aspect-[3/4] rounded-2xl overflow-hidden cursor-pointer bg-pd-brown">
              <img src={p.img} alt={p.title}
                className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-pd-brown/90 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <p className="text-pd-gold text-xs tracking-widest uppercase mb-2">{p.tag}</p>
                <h3 className="text-white text-xl font-medium">{p.title}</h3>
              </div>
              <div className="absolute top-4 right-4 w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity">
                →
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
