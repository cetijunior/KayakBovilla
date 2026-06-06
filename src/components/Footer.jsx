export default function Footer() {
  return (
    <footer className="bg-neutral-slate dark:bg-neutral-950 py-20 text-white transition-colors duration-300">
      <div className="mx-auto max-w-7xl px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-12">
        <div className="space-y-4 text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-2">
            <div className="h-8 w-8 rounded bg-white/10 flex items-center justify-center">
              <span className="text-[10px] font-black tracking-tighter">BK</span>
            </div>
            <span className="text-xl font-black uppercase tracking-tighter">Bovilla Kayaks</span>
          </div>
          <p className="text-white/40 text-xs font-medium max-w-xs">
            Albania&apos;s premier alpine kayaking experience. 
            Sustainable adventure at the foot of Gamti Mountain.
          </p>
        </div>

        <div className="flex gap-8 text-[10px] font-black uppercase tracking-[0.2em] text-white/60">
          <a href="#home" className="hover:text-white transition-colors">Home</a>
          <a href="#experiences" className="hover:text-white transition-colors">Tours</a>
          <a href="#gallery" className="hover:text-white transition-colors">Gallery</a>
          <a href="#contact" className="hover:text-white transition-colors">Contact</a>
        </div>

        <div className="text-center md:text-right space-y-2">
          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-white/30">
            &copy; 2025 Bovilla Kayaks
          </p>
          <p className="text-[10px] font-medium text-white/40">
            Adventure awaits in the silence.
          </p>
        </div>
      </div>
    </footer>
  )
}