import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export function Navbar() {
  const navRef = useRef<HTMLElement>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    gsap.fromTo(navRef.current, { opacity: 0, y: -20 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', delay: 1.6 });
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      ref={navRef}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'backdrop-blur-md bg-pd-brown/70 border-b border-white/5' : ''
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-16 md:h-20 flex items-center justify-between">
        {/* Logo */}
        <a href="#home" className="font-serif text-xl font-bold tracking-widest text-white uppercase">
          Purvesh<span className="text-pd-gold">.</span>Dev
        </a>

        {/* Nav links */}
        <nav className="hidden md:flex items-center gap-8 text-sm tracking-widest text-white/70 uppercase">
          {['Work', 'Skills', 'Services', 'About'].map((l) => (
            <a key={l} href={`#${l.toLowerCase()}`}
               className="hover:text-white transition-colors duration-200 relative after:absolute after:-bottom-0.5 after:left-0 after:h-px after:w-0 after:bg-pd-gold after:transition-all hover:after:w-full">
              {l}
            </a>
          ))}
        </nav>

        {/* CTA */}
        <a href="#contact"
           className="hidden md:block rounded-full border border-white/30 px-6 py-2.5 text-xs tracking-widest text-white uppercase hover:bg-white hover:text-pd-brown transition-all duration-300">
          Hire Me
        </a>
      </div>
    </header>
  );
}
