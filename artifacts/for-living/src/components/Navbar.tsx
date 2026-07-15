import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 80);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "Services", href: "#services" },
    { label: "Work", href: "#work" },
    { label: "About", href: "#about" },
  ];

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 py-6 px-4 md:px-8",
      )}
    >
      <div
        className={cn(
          "max-w-7xl mx-auto flex items-center justify-between transition-all duration-500 rounded-full px-6 py-3",
          isScrolled
            ? "bg-fl-brown/80 backdrop-blur-md border border-white/10"
            : "bg-transparent"
        )}
      >
        <div className="flex items-center gap-4">
          <Link href="/" className="flex items-center">
            <img
              src="https://cdn.prod.website-files.com/696a99fdabc03596762256a7/6972130e4f4e79ec4bd486a0_logo-type-white-color.svg"
              alt="FOR LIVING"
              className="h-4"
            />
          </Link>
        </div>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className={cn(
                "text-sm tracking-wide transition-colors",
                location === link.href || (location === "/" && link.href === "/")
                  ? "text-white underline underline-offset-4 decoration-fl-gold"
                  : "text-white/70 hover:text-white"
              )}
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-6">
          <div className="text-white/70 text-sm tracking-wider">
            <span className="text-white">EN</span> <span className="mx-1">|</span> IT
          </div>
          <button className="rounded-full border border-white/30 px-6 py-2 text-sm text-white tracking-wide transition-all hover:bg-white hover:text-fl-brown">
            CONTACT
          </button>
        </div>

        <button
          className="md:hidden text-white"
          onClick={() => setMobileMenuOpen(true)}
        >
          <Menu className="w-6 h-6" />
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={cn(
          "fixed inset-0 z-50 bg-fl-sienna transition-transform duration-500 flex flex-col justify-center items-center",
          mobileMenuOpen ? "translate-y-0" : "-translate-y-full"
        )}
      >
        <button
          className="absolute top-8 right-8 text-white"
          onClick={() => setMobileMenuOpen(false)}
        >
          <X className="w-8 h-8" />
        </button>
        <div className="flex flex-col items-center gap-8 text-2xl tracking-widest text-white uppercase">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="hover:text-fl-gold transition-colors"
            >
              {link.label}
            </a>
          ))}
          <button className="mt-8 rounded-full border border-white px-8 py-3 text-lg transition-all hover:bg-white hover:text-fl-brown">
            CONTACT
          </button>
        </div>
      </div>
    </nav>
  );
}
