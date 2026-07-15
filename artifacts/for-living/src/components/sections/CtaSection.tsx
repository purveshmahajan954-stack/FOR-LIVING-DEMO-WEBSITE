export function CtaSection() {
  return (
    <section className="relative py-32 md:py-48 flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://cdn.prod.website-files.com/696a99fdabc03596762256a7/69721309dcc3b4ecaac27a78_CTA-bg.avif" 
          alt="CTA background" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-4xl mx-auto">
        <h2 className="text-4xl md:text-7xl font-medium tracking-tight text-white mb-12">
          Ready to transform your space?
        </h2>
        <button className="group relative overflow-hidden rounded-full border border-white px-10 py-5 text-sm tracking-widest text-white uppercase transition-all hover:border-white bg-transparent">
          <div className="absolute inset-0 bg-white translate-y-[100%] transition-transform duration-300 ease-out group-hover:translate-y-0" />
          <span className="relative z-10 group-hover:text-fl-brown transition-colors duration-300 font-medium">START A PROJECT</span>
        </button>
      </div>
    </section>
  );
}
