export default function TourCard({ tour }) {
  return (
    <article className="group flex flex-col justify-between rounded-3xl border border-neutral-200 dark:border-white/5 bg-white dark:bg-white/[0.03] p-8 transition-all duration-500 shadow-[0_10px_30px_-15px_rgba(0,0,0,0.05)] hover:shadow-[0_40px_80px_-20px_rgba(15,118,110,0.15)] dark:hover:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.5)] hover:-translate-y-2">
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="h-1 w-12 bg-lake-medium" />
          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-neutral-400 dark:text-white/30">{tour.duration}</span>
        </div>
        
        <div className="space-y-3">
          <h3 className="text-2xl font-black tracking-tighter text-[var(--accent-color)] uppercase leading-none transition-colors duration-300">
            {tour.title}
          </h3>
          <p className="text-sm font-medium text-[var(--text-muted)] leading-relaxed transition-colors duration-300">
            {tour.description}
          </p>
        </div>

        <div className="pt-4 flex flex-col gap-2">
          <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-widest text-[var(--text-muted)] opacity-60">
            <span>Price</span>
            <span className="text-[var(--accent-color)] font-bold">{tour.price}</span>
          </div>
          <div className="w-full h-px bg-neutral-200 dark:bg-white/10 transition-colors duration-300" />
          <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-widest text-[var(--text-muted)] opacity-60">
            <span>Level</span>
            <span className="text-[var(--accent-color)] font-bold">{tour.difficulty}</span>
          </div>
        </div>
      </div>

      <button className="mt-10 inline-flex items-center justify-center rounded-xl bg-lake-deep dark:bg-white dark:text-neutral-900 py-4 text-[10px] font-black uppercase tracking-[0.2em] text-white transition-all hover:bg-lake-medium dark:hover:bg-lake-light active:scale-95 shadow-lg shadow-lake-deep/20 dark:shadow-none">
        Reserve Spot
      </button>
    </article>

  )
}




