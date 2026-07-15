import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode } from "swiper/modules";
import "swiper/css";
import "swiper/css/free-mode";

const projects = [
  {
    name: "Villa Lindi",
    image: "https://cdn.prod.website-files.com/696a99fdabc03596762256b9/6a1808dce26efe4dcc96e742_190413-SAVL-CN-CAmelie-Lindi-OMP-21-web.jpg"
  },
  {
    name: "Villa H",
    image: "https://cdn.prod.website-files.com/696a99fdabc03596762256a7/697212f7d044b13fc225dbc3_villah.avif"
  },
  {
    name: "Creative Engineering",
    image: "https://cdn.prod.website-files.com/696a99fdabc03596762256a7/697212f7d044b13fc225dbc7_creative-engeneering.avif"
  },
  {
    name: "Penthouse Milano",
    image: "https://cdn.prod.website-files.com/696a99fdabc03596762256b9/69e38e58b51c954a19d3e7f3__00_1.jpg"
  },
  {
    name: "Palazzo Roma",
    image: "https://cdn.prod.website-files.com/696a99fdabc03596762256b9/69e394b154b6e8f3c2be0e53__MG_4712.jpg"
  },
  {
    name: "Chalet Cortina",
    image: "https://cdn.prod.website-files.com/696a99fdabc03596762256b9/69e60323b41ee84a87fc965c_IMG_2661.jpg"
  }
];

export function WorkSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (!sectionRef.current || !headingRef.current) return;

    gsap.fromTo(
      headingRef.current,
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        }
      }
    );
  }, []);

  return (
    <section id="work" ref={sectionRef} className="bg-fl-beige py-24 md:py-40 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-16 md:mb-24">
        <h2 
          ref={headingRef}
          className="text-4xl md:text-6xl text-fl-brown font-medium tracking-tight"
        >
          Work that speaks for us
        </h2>
      </div>

      <div className="pl-6 md:pl-[calc((100vw-80rem)/2+1.5rem)]">
        <Swiper
          modules={[FreeMode]}
          spaceBetween={24}
          slidesPerView="auto"
          freeMode={{ enabled: true, momentumRatio: 0.25 }}
          grabCursor={true}
          className="w-full !overflow-visible"
        >
          {projects.map((project, i) => (
            <SwiperSlide key={i} className="!w-[85vw] md:!w-[500px]">
              <div className="group relative aspect-[4/5] overflow-hidden rounded-2xl cursor-pointer">
                <img 
                  src={project.image} 
                  alt={project.name}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                  <h3 className="text-white text-2xl md:text-3xl font-medium transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    {project.name}
                  </h3>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      <div className="max-w-7xl mx-auto px-6 mt-16 flex justify-end">
        <a href="#" className="group inline-flex items-center gap-4 text-fl-brown uppercase tracking-widest text-sm font-medium">
          <span className="relative overflow-hidden">
            <span className="inline-block transition-transform duration-300 group-hover:-translate-y-full">View all work</span>
            <span className="absolute left-0 top-0 inline-block translate-y-full transition-transform duration-300 group-hover:translate-y-0 text-fl-gold">View all work</span>
          </span>
          <span className="transition-transform duration-300 group-hover:translate-x-2">→</span>
        </a>
      </div>
    </section>
  );
}
