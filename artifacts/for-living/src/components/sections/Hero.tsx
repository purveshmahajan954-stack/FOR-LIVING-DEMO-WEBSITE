import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function Hero() {
  const heroRef    = useRef<HTMLDivElement>(null);
  const bgRef      = useRef<HTMLImageElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!heroRef.current) return;

    // ── Parallax background ──────────────────────────────────────────────────
    if (bgRef.current) {
      gsap.to(bgRef.current, {
        yPercent: 30,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }

    // ── Scroll-fade content ──────────────────────────────────────────────────
    if (contentRef.current) {
      gsap.to(contentRef.current, {
        opacity: 0,
        y: -40,
        scale: 0.97,
        scrollTrigger: {
          trigger: heroRef.current,
          start: "10% top",
          end: "50% top",
          scrub: true,
        },
      });
    }

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative min-h-[100dvh] flex flex-col justify-center items-center overflow-hidden bg-fl-sienna pt-24 pb-32"
    >
      {/* Blueprint background */}
      <div className="absolute inset-0 w-full h-[120%] -top-[10%] z-0 pointer-events-none opacity-20">
        <img
          ref={bgRef}
          src="https://cdn.prod.website-files.com/696a99fdabc03596762256a7/69a0697272672ad6f739cc43_218ac1824fb29d1b75c0f23b7d8cadb3_hero_line_bg_test.webp"
          alt=""
          className="w-full h-full object-cover object-center"
        />
      </div>

      {/* ── Main content ── */}
      <div
        ref={contentRef}
        className="relative z-10 max-w-7xl mx-auto px-6 w-full flex flex-col items-center text-center"
      >
        {/* Monogram — delay 0 */}
        <div className="flex flex-col items-center mb-8 gap-3">
          <img
            src="https://cdn.prod.website-files.com/696a99fdabc03596762256a7/69b2da020ca02d6a4bacd15c_Webclip.svg"
            alt="FOR LIVING Monogram"
            className="w-16 h-16 hero-reveal"
            style={{ animationDelay: "0.1s" }}
          />
          {/* Tagline — delay 0.3s */}
          <p
            className="text-fl-gold italic text-xl font-serif tracking-wide hero-reveal"
            style={{ animationDelay: "0.3s" }}
          >
            PURVESH.DEV
          </p>
        </div>

        {/* Heading */}
        <h1 className="text-4xl md:text-6xl lg:text-[7vw] leading-[1.05] uppercase tracking-tighter text-white font-medium mb-8">
          {/* Line 1 — delay 0.55s */}
          <div className="block hero-reveal" style={{ animationDelay: "0.55s" }}>
            THE POETRY OF DESIGN &amp;
          </div>
          {/* Line 2 — delay 0.73s */}
          <div className="block hero-reveal" style={{ animationDelay: "0.73s" }}>
            THE ENGINEERING OF CRAFT
          </div>
        </h1>

        {/* Subtext — delay 1.0s */}
        <p
          className="max-w-2xl text-white/65 text-lg md:text-xl leading-relaxed mb-12 hero-reveal"
          style={{ animationDelay: "1.0s" }}
        >
          We turn architectural designs into masterpiece interiors crafted by
          genius Italian artists.
        </p>

        {/* CTA — delay 1.2s */}
        <button
          className="group relative overflow-hidden rounded-full border border-white/30 px-10 py-4 text-sm tracking-widest text-white uppercase transition-all hover:border-white hero-reveal"
          style={{ animationDelay: "1.2s" }}
        >
          <div className="absolute inset-0 bg-white translate-y-[101%] transition-transform duration-300 ease-out group-hover:translate-y-0" />
          <span className="relative z-10 group-hover:text-fl-brown transition-colors duration-300">
            START A PROJECT
          </span>
        </button>
      </div>

      {/* ── Feature images ── */}
      <div className="relative z-20 max-w-5xl mx-auto px-6 w-full flex justify-center gap-4 md:gap-8 mt-20">
        {[
          "https://cdn.prod.website-files.com/696a99fdabc03596762256a7/69778c4bde9bc087e918c7d1_36af622f64678b8501589fcafdb3418e_hp_hero_feat_1.avif",
          "https://cdn.prod.website-files.com/696a99fdabc03596762256a7/69778c4bc95d2e42ab395742_9367d2f355cff9d39a7705e77ca43d52_hp_hero_feat_2.avif",
          "https://cdn.prod.website-files.com/696a99fdabc03596762256a7/69778c4ba684c33997af10dc_675e05a041cec1b4bd5a1d3ea21ee39d_hp_hero_feat_3.avif",
        ].map((src, i) => (
          <div
            key={i}
            className={`hero-reveal hero-feature w-24 h-24 md:w-40 md:h-40 rounded-xl overflow-hidden shadow-2xl ${
              i === 1 ? "md:-translate-y-8" : ""
            }`}
            style={{ animationDelay: `${1.35 + i * 0.12}s` }}
          >
            <img src={src} alt={`Feature ${i + 1}`} className="w-full h-full object-cover" />
          </div>
        ))}
      </div>
    </section>
  );
}
