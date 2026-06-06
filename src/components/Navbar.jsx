const links = [
  { href: '#home', label: 'Home' },
  { href: '#experiences', label: 'Tours' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#contact', label: 'Contact' },
]

export default function Navbar({ darkMode, setDarkMode }) {
  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-white/80 dark:bg-neutral-900/80 backdrop-blur-xl border-b border-neutral-200 dark:border-white/5 shadow-sm transition-all duration-300">

      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 md:px-12 py-5">
        <a href="#home" className="flex items-center gap-2 group">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-lake-deep text-white shadow-lg group-hover:scale-105 transition-all duration-300">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 3c-1.1.5-2.2.4-3.1-.1l-7.9-4-7.9 4C2.2 3.4 1.1 3.5 0 3l2.5 15.5L12 24l9.5-5.5L22 3z"/><path d="M12 11V3"/></svg>
          </div >
          <span className="text-xl font-black tracking-tighter text-lake-deep dark:text-white uppercase">Bovilla Kayaks</span>
        </a>

        <div className="hidden md:flex items-center gap-10 text-[11px] font-black uppercase tracking-widest text-neutral-900/60 dark:text-white/50">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-lake-deep dark:hover:text-white transition-colors relative group"
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-lake-deep dark:bg-white transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </div>


        <div className="flex items-center gap-4">
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="p-2.5 rounded-xl bg-neutral-100 dark:bg-white/5 text-neutral-slate dark:text-white hover:scale-110 active:scale-95 transition-all"
            aria-label="Toggle theme"
          >
            {darkMode ? (
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>
            )}
          </button>

          <a
            href="#booking"
            className="hidden sm:inline-flex items-center rounded-full bg-lake-deep px-6 py-2.5 text-[10px] font-black uppercase tracking-[0.2em] text-white shadow-xl shadow-lake-deep/20 hover:bg-lake-medium hover:-translate-y-0.5 transition-all duration-300"
          >
            Book Now
          </a>
        </div>
      </nav>
    </header>
  )
}



