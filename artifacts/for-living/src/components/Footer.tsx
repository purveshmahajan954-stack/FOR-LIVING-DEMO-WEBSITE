import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="bg-[#1A0A04] text-white pt-24 pb-12 relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 w-full overflow-hidden">
        <svg viewBox="0 0 1440 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-6 text-fl-gold opacity-50">
          <path d="M0 12L1440 12" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" />
        </svg>
      </div>
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-24">
          <div className="col-span-1 md:col-span-1">
            <img
              src="https://cdn.prod.website-files.com/696a99fdabc03596762256a7/69a5814011100e2403c08bb6_footer_logo_milano-white-color.svg"
              alt="FOR LIVING MILANO"
              className="w-48 mb-8"
            />
            <div className="text-white/60 text-sm leading-relaxed">
              <p>Via della Moscova 13</p>
              <p>20121 Milan, Italy</p>
            </div>
          </div>

          <div>
            <h4 className="text-fl-gold text-sm tracking-widest uppercase mb-6">Navigation</h4>
            <ul className="space-y-4 text-white/80">
              <li><a href="#home" className="hover:text-white transition-colors">Home</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Services</a></li>
              <li><a href="#work" className="hover:text-white transition-colors">Work</a></li>
              <li><a href="#about" className="hover:text-white transition-colors">About</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-fl-gold text-sm tracking-widest uppercase mb-6">Connect</h4>
            <ul className="space-y-4 text-white/80">
              <li><a href="#" className="hover:text-white transition-colors">Instagram</a></li>
              <li><a href="#" className="hover:text-white transition-colors">LinkedIn</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Pinterest</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-fl-gold text-sm tracking-widest uppercase mb-6">Contact</h4>
            <ul className="space-y-4 text-white/80">
              <li><a href="mailto:info@for-living.it" className="hover:text-white transition-colors text-[16px] text-left">PURVESH.DEV</a></li>
              <li><a href="tel:+918485838126" className="hover:text-white transition-colors">+91 8485838126</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-white/40 uppercase tracking-widest">
          <p>2026 © For Living S.r.l. - VAT 1234567890</p>
          <p>Made by Purvesh Studio</p>
        </div>
      </div>
    </footer>
  );
}
