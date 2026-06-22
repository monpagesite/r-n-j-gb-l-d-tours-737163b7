import { siteContent } from '../lib/siteContent';

export default function GallerySection() {
  const { gallery } = siteContent;

  return (
    <section id="gallery" className="bg-surface py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center mb-12" data-reveal>
          <h2 className="font-serif font-semibold text-4xl md:text-5xl text-text tracking-tight mb-4">
            {gallery.title}
          </h2>
          <p className="text-lg text-text-muted max-w-2xl mx-auto">
            {gallery.subtitle}
          </p>
        </div>

        {/* Masonry Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {gallery.images.map((image, index) => (
            <div
              key={index}
              className={`overflow-hidden rounded-2xl bg-background group cursor-pointer ${
                index === 0 || index === 4 ? 'md:row-span-2' : ''
              }`}
              data-reveal
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <img
                src={image.url}
                alt={image.alt}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
