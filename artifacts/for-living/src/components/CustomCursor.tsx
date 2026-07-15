import { useEffect, useRef } from "react";
import gsap from "gsap";

export function CustomCursor() {
  const ringRef  = useRef<HTMLDivElement>(null);
  const dotRef   = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ring = ringRef.current!;
    const dot  = dotRef.current!;

    // Hide the default cursor site-wide
    document.documentElement.style.cursor = "none";

    let mouseX = window.innerWidth  / 2;
    let mouseY = window.innerHeight / 2;

    // Dot follows instantly; ring follows with lag via gsap ticker
    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      // Dot: instant
      gsap.set(dot, { x: mouseX, y: mouseY });
    };

    // Ring: smooth lag
    const ticker = () => {
      gsap.to(ring, {
        x: mouseX,
        y: mouseY,
        duration: 0.45,
        ease: "power2.out",
        overwrite: "auto",
      });
    };

    // Hover on links / buttons → expand ring, hide dot
    const onEnter = () => {
      gsap.to(ring, { scale: 1.8, borderColor: "rgba(196,147,90,0.9)", duration: 0.3, ease: "power2.out" });
      gsap.to(dot,  { scale: 0,   duration: 0.2 });
    };
    const onLeave = () => {
      gsap.to(ring, { scale: 1,   borderColor: "rgba(255,255,255,0.7)", duration: 0.3, ease: "power2.out" });
      gsap.to(dot,  { scale: 1,   duration: 0.2 });
    };

    const attachHover = () => {
      document.querySelectorAll("a, button, [data-cursor]").forEach((el) => {
        el.addEventListener("mouseenter", onEnter);
        el.addEventListener("mouseleave", onLeave);
      });
    };

    window.addEventListener("mousemove", onMove);
    gsap.ticker.add(ticker);
    attachHover();

    // Re-attach on DOM mutations (e.g. route changes)
    const obs = new MutationObserver(attachHover);
    obs.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener("mousemove", onMove);
      gsap.ticker.remove(ticker);
      document.documentElement.style.cursor = "";
      obs.disconnect();
    };
  }, []);

  return (
    <>
      {/* Outer lagging ring */}
      <div
        ref={ringRef}
        style={{
          position:        "fixed",
          top:             0,
          left:            0,
          width:           36,
          height:          36,
          marginTop:       -18,
          marginLeft:      -18,
          borderRadius:    "50%",
          border:          "1.5px solid rgba(255,255,255,0.7)",
          pointerEvents:   "none",
          zIndex:          99999,
          mixBlendMode:    "difference",
          willChange:      "transform",
          backdropFilter:  "blur(0px)",
        }}
      />

      {/* Inner sharp dot */}
      <div
        ref={dotRef}
        style={{
          position:      "fixed",
          top:           0,
          left:          0,
          width:         5,
          height:        5,
          marginTop:     -2.5,
          marginLeft:    -2.5,
          borderRadius:  "50%",
          background:    "#fff",
          pointerEvents: "none",
          zIndex:        99999,
          mixBlendMode:  "difference",
          willChange:    "transform",
        }}
      />
    </>
  );
}
