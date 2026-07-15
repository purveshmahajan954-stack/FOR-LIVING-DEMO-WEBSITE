import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// ── Image data ──────────────────────────────────────────────────────────────
const LEFT_IMGS = [
  "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&h=800&fit=crop",
  "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=800&fit=crop",
  "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=600&h=800&fit=crop",
  "https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=600&h=800&fit=crop",
];
const RIGHT_IMGS = [
  "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=600&h=800&fit=crop",
  "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=600&h=800&fit=crop",
  "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=600&h=800&fit=crop",
  "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=600&h=800&fit=crop",
];
// Portrait shown in the circular reveal
const PORTRAIT =
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=800&fit=crop&crop=face";

export function GalleryReveal() {
  const wrapRef    = useRef<HTMLDivElement>(null);
  const viewRef    = useRef<HTMLDivElement>(null);
  const leftRef    = useRef<HTMLDivElement>(null);
  const rightRef   = useRef<HTMLDivElement>(null);
  const circleRef  = useRef<HTMLDivElement>(null);
  const fullRef    = useRef<HTMLDivElement>(null);
  const labelRef   = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrap   = wrapRef.current;
    const view   = viewRef.current;
    const left   = leftRef.current;
    const right  = rightRef.current;
    const circle = circleRef.current;
    const full   = fullRef.current;
    const label  = labelRef.current;
    if (!wrap || !view || !left || !right || !circle || !full || !label) return;

    // ── Initial states ───────────────────────────────────────────────────────
    gsap.set([circle, full, label], { autoAlpha: 0 });
    gsap.set(circle, { scale: 0.9, y: 30, borderRadius: "50%" });
    gsap.set(full,   { scale: 1.05, borderRadius: "50%" });

    // ── Master timeline (scroll-scrubbed) ────────────────────────────────────
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: wrap,
        start: "top top",
        end: "+=300%",
        scrub: 1,
        pin: true,
        anticipatePin: 1,
      },
    });

    // Phase 1 (0 → 0.4): columns scroll upward with horizontal stagger
    tl.to(
      left,
      {
        yPercent: -65,
        x: -10,
        ease: "power3.inOut",
        duration: 0.4,
      },
      0
    ).to(
      right,
      {
        yPercent: -65,
        x: 10,
        ease: "power3.inOut",
        duration: 0.4,
      },
      0.02                 // slight stagger between columns
    );

    // Phase 2 (0.4 → 0.7): columns continue + fade out
    tl.to(
      left,
      { yPercent: -115, x: -16, autoAlpha: 0, ease: "power3.inOut", duration: 0.3 },
      0.4
    ).to(
      right,
      { yPercent: -115, x: 16, autoAlpha: 0, ease: "power3.inOut", duration: 0.3 },
      0.42
    );

    // Phase 3 (0.55 → 0.75): circular portrait rises in
    tl.to(
      circle,
      {
        autoAlpha: 1,
        scale: 1,
        y: 0,
        ease: "power3.out",
        duration: 0.2,
      },
      0.55
    );

    // Phase 4 (0.75 → 1.0): circle expands → full-frame image
    tl.to(
      circle,
      {
        autoAlpha: 0,
        scale: 1.1,
        ease: "power3.inOut",
        duration: 0.15,
      },
      0.78
    ).to(
      full,
      {
        autoAlpha: 1,
        scale: 1,
        borderRadius: "0%",
        ease: "power3.inOut",
        duration: 0.22,
      },
      0.78
    ).to(
      label,
      { autoAlpha: 1, y: 0, ease: "power3.out", duration: 0.15 },
      0.9
    );

    return () => {
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, []);

  // ── Card component (inline for locality) ──────────────────────────────────
  const Card = ({ src, delay = 0 }: { src: string; delay?: number }) => (
    <div
      className="relative w-full rounded-xl overflow-hidden flex-shrink-0"
      style={{ height: "46vh", marginBottom: "16px", animationDelay: `${delay}ms` }}
    >
      <img src={src} alt="" className="w-full h-full object-cover" />
    </div>
  );

  return (
    <section
      ref={wrapRef}
      id="gallery"
      className="relative w-full bg-pd-brown"
      style={{ height: "100vh" }}
    >
      {/* ── Clipping viewport ─────────────────────────────────────────────── */}
      <div
        ref={viewRef}
        className="absolute inset-0 overflow-hidden"
      >
        {/* Grid label */}
        <div className="absolute top-10 left-1/2 -translate-x-1/2 z-20 text-center">
          <p className="text-pd-gold text-xs tracking-[0.3em] uppercase">Selected Work</p>
        </div>

        {/* Two-column track */}
        <div className="absolute inset-0 flex items-start justify-center gap-4 pt-24 px-6 md:px-20 z-10">
          {/* Left column — slides with slight leftward drift */}
          <div
            ref={leftRef}
            className="flex flex-col w-1/2"
            style={{ willChange: "transform, opacity" }}
          >
            {LEFT_IMGS.map((src, i) => (
              <Card key={i} src={src} delay={i * 80} />
            ))}
          </div>

          {/* Right column — slides with slight rightward drift, 1 card offset */}
          <div
            ref={rightRef}
            className="flex flex-col w-1/2 mt-16"
            style={{ willChange: "transform, opacity" }}
          >
            {RIGHT_IMGS.map((src, i) => (
              <Card key={i} src={src} delay={i * 80 + 40} />
            ))}
          </div>
        </div>

        {/* ── Circular portrait ─────────────────────────────────────────── */}
        <div
          ref={circleRef}
          className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none"
          style={{ willChange: "transform, opacity" }}
        >
          <div
            className="relative overflow-hidden shadow-2xl"
            style={{
              width: "min(380px, 70vw)",
              height: "min(380px, 70vw)",
              borderRadius: "50%",
            }}
          >
            <img
              src={PORTRAIT}
              alt="Purvesh"
              className="w-full h-full object-cover"
            />
            {/* Gold ring */}
            <div
              className="absolute inset-0 rounded-full border-2 border-pd-gold/40 pointer-events-none"
            />
          </div>
        </div>

        {/* ── Full-frame final image ─────────────────────────────────────── */}
        <div
          ref={fullRef}
          className="absolute inset-0 z-30 overflow-hidden"
          style={{ willChange: "transform, opacity" }}
        >
          <img
            src={PORTRAIT}
            alt="Purvesh — Full"
            className="w-full h-full object-cover"
          />
          {/* Dark overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-pd-brown/80" />

          {/* Name label */}
          <div
            ref={labelRef}
            className="absolute bottom-16 left-1/2 -translate-x-1/2 text-center"
            style={{ transform: "translate(-50%, 20px)" }}
          >
            <p className="text-white font-serif text-4xl md:text-6xl font-bold tracking-tight mb-2">
              Purvesh<span className="text-pd-gold">.</span>
            </p>
            <p className="text-white/50 text-sm tracking-[0.4em] uppercase">
              Full-Stack Developer
            </p>
          </div>
        </div>
      </div>

      {/* Scroll hint */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-40 flex flex-col items-center gap-2 text-white/30 text-xs tracking-widest uppercase">
        <div className="w-px h-10 bg-white/20 animate-pulse" />
        Scroll
      </div>
    </section>
  );
}
