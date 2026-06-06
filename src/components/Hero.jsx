export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center justify-center text-white overflow-hidden bg-neutral-slate"
    >
      {/* Background Image with subtle zoom effect */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-[10000ms] scale-105 hover:scale-110" 
        style={{ backgroundImage: `url('/bovilla_kayak_hero.png')` }}
      />
      
      {/* Heavy-duty multi-layer overlay for maximum text visibility */}
      <div className="absolute inset-0 bg-black/40" />
      <div className="absolute inset-0 bg-linear-to-b from-neutral-900/60 via-transparent to-neutral-900/80" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-12 py-32 text-center">
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-1000">
          <p className="text-[10px] md:text-xs font-black uppercase tracking-[0.5em] text-lake-light drop-shadow-lg">
            Untouched Nature · Bovilla Lake
          </p>
          
          <h1 className="mx-auto max-w-4xl text-5xl md:text-7xl lg:text-9xl font-black leading-[1] tracking-tighter drop-shadow-[0_10px_20px_rgba(0,0,0,0.5)]">
            PADDLE INTO THE <br/>
            <span className="text-lake-medium">EMERALD</span> SILENCE.
          </h1>
          
          <p className="mx-auto max-w-2xl text-lg md:text-xl text-white font-medium drop-shadow-lg leading-relaxed opacity-90">
            Experience Albania&apos;s most stunning alpine lake from a different perspective. 
            Calm waters, mountain peaks, and the rhythmic oar.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-10">
            <a
              href="#experiences"
              className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-white px-10 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-lake-deep shadow-2xl transition-all hover:scale-105"
            >
              <span className="relative z-10 transition-colors group-hover:text-white">Explore Tours</span>
              <div className="absolute inset-0 z-0 bg-lake-deep translate-y-full transition-transform duration-300 group-hover:translate-y-0" />
            </a>
            
            <a
              href="#gallery"
              className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/5 backdrop-blur-md px-10 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-white hover:bg-white/10 hover:border-white transition-all shadow-xl"
            >
              View Gallery
            </a>
          </div>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-30">
        <div className="w-px h-12 bg-white" />
      </div>
    </section>
  )
}


