const images = [
  { url: '/bovilla_kayak_hero.png', label: 'Sunrise on the Lake' },
  { url: '/bovilla_kayak_adventure.png', label: 'Exploring the Canyons' },
  { url: '/bovilla_kayak_hero.png', label: 'Emerald Reflections' },
  { url: '/bovilla_kayak_adventure.png', label: 'The Mountain Silence' },
]

export default function GalleryGrid() {
  return (
    <section id="gallery" className="py-32 bg-[var(--bg-gallery)] transition-colors duration-300">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mb-20 space-y-4">
          <h2 className="text-4xl md:text-5xl font-black tracking-tighter text-[var(--accent-color)] uppercase leading-none transition-colors duration-300">
            Captured <span className="text-lake-medium">Moments</span>
          </h2>
          <p className="max-w-xl text-lg text-[var(--text-muted)] font-medium transition-colors duration-300">
            A glimpse into the serene beauty of Bovilla from the water.
          </p>



        </div>

        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-4">
          {images.map((image, index) => (
            <div
              key={index}
              className="group relative aspect-square overflow-hidden rounded-2xl bg-neutral-200 dark:bg-neutral-800"
            >
              <img
                src={image.url}
                alt={image.label}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 transition-opacity duration-300 group-hover:opacity-100 flex items-end p-6">
                <p className="text-white text-[10px] font-black uppercase tracking-widest leading-none">
                  {image.label}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}



