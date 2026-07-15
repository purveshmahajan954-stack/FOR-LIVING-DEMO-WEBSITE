export function Footer() {
  return (
    <footer className="bg-pd-brown border-t border-white/10 py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-10">
          {/* Brand */}
          <div>
            <p className="font-serif text-2xl font-bold tracking-widest text-white uppercase mb-2">
              Purvesh<span className="text-pd-gold">.</span>Dev
            </p>
            <p className="text-white/40 text-sm">Crafting digital experiences with precision.</p>
          </div>

          {/* Links */}
          <div className="flex gap-10 text-sm tracking-widest text-white/50 uppercase">
            {['Work', 'Skills', 'Services', 'About'].map((l) => (
              <a key={l} href={`#${l.toLowerCase()}`} className="hover:text-pd-gold transition-colors">{l}</a>
            ))}
          </div>

          {/* Social */}
          <div className="flex gap-5">
            {[
              { label: 'GitHub',   href: 'https://github.com/' },
              { label: 'LinkedIn', href: 'https://linkedin.com/' },
              { label: 'Twitter',  href: 'https://twitter.com/' },
            ].map(({ label, href }) => (
              <a key={label} href={href} target="_blank" rel="noreferrer"
                 className="text-sm text-white/40 hover:text-pd-gold transition-colors tracking-widest uppercase">
                {label}
              </a>
            ))}
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/30 text-xs tracking-widest uppercase">
            © {new Date().getFullYear()} Purvesh.Dev — All rights reserved
          </p>
          <p className="text-white/20 text-xs italic font-serif">Built with passion &amp; precision</p>
        </div>
      </div>
    </footer>
  );
}
