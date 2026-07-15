import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const materials = [
  { name: "Wood", image: "https://cdn.prod.website-files.com/696a99fdabc03596762256a7/6978e3b37af7bec5ad932857_8da9000defa101e013656110f72d3369_material_sample_wood.avif" },
  { name: "Leather", image: "https://cdn.prod.website-files.com/696a99fdabc03596762256a7/69946434de5ca2f09cd789aa_map_materials_leather.avif" },
  { name: "Glass", image: "https://cdn.prod.website-files.com/696a99fdabc03596762256a7/69946829bde8a348b5ff9e16_map_materials_glass.avif" },
  { name: "Marble", image: "https://cdn.prod.website-files.com/696a99fdabc03596762256a7/69af2317ea3a049b36fe87b5_map_materials_marble.avif" },
  { name: "Metal", image: "https://cdn.prod.website-files.com/696a99fdabc03596762256a7/69946977bb1715e391d096d9_map_materials_metal.avif" },
  { name: "Natural Stone", image: "https://cdn.prod.website-files.com/696a99fdabc03596762256a7/69946a1dd3d2e106c4767c48_map_materials_natural%20stone.avif" }
];

export function CraftSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<HTMLImageElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current || !mapRef.current || !cardsRef.current) return;

    const cards = cardsRef.current.querySelectorAll('.material-card');

    gsap.fromTo(
      mapRef.current,
      { x: 100, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 60%",
        }
      }
    );

    gsap.fromTo(
      cards,
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: cardsRef.current,
          start: "top 80%",
        }
      }
    );
  }, []);

  return (
    <section ref={sectionRef} className="relative bg-fl-beige py-24 md:py-40 overflow-hidden">
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
        <img 
          src="https://cdn.prod.website-files.com/696a99fdabc03596762256a7/697212f7d044b13fc225dbd5_wave-bg.avif" 
          alt="Wave Background" 
          className="w-full h-full object-cover"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
          <div>
            <h2 className="text-4xl md:text-6xl text-fl-brown font-medium tracking-tight mb-8">
              Connection to craft and tradition
            </h2>
            <h3 className="text-xl md:text-2xl text-fl-brown/80 font-serif italic mb-6">
              Perfect craft from the best of Italy
            </h3>
            <p className="text-fl-brown/70 text-lg leading-relaxed max-w-lg">
              We collaborate with generations of Italian artisans who dedicate their lives to perfecting materials. From the marble quarries of Carrara to the master woodworkers of Brianza, every element is sourced and shaped with profound respect for its origin.
            </p>
          </div>
          <div className="relative aspect-square md:aspect-auto md:h-[600px] flex justify-center lg:justify-end">
            <img 
              ref={mapRef}
              src="https://cdn.prod.website-files.com/696a99fdabc03596762256a7/697a33d627c7dd3daaeb5596_ca67ec36d9c0e8d0bbd4f07b4d10b3ec_it-map-materials.avif" 
              alt="Map of Italy showing material regions"
              className="w-full h-full object-contain drop-shadow-2xl"
            />
          </div>
        </div>

        <div ref={cardsRef} className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {materials.map((material, i) => (
            <div key={i} className="material-card bg-white rounded-2xl p-4 shadow-sm border border-fl-brown/5 flex flex-col items-center group cursor-pointer hover:shadow-md transition-shadow">
              <div className="w-full aspect-square rounded-xl overflow-hidden mb-4">
                <img 
                  src={material.image} 
                  alt={material.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <span className="text-fl-brown font-medium tracking-wide uppercase text-xs">{material.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
