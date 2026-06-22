import { ArrowRight } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export default function DestinationsSection() {
  const { destinations } = siteContent;

  return (
    <section id="destinations" className="bg-background py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="mb-12" data-reveal>
          <p className="text-sm uppercase tracking-wide text-secondary font-medium mb-2">
            {destinations.overline}
          </p>
          <h2 className="font-serif font-semibold text-4xl md:text-5xl text-text tracking-tight">
            {destinations.title}
          </h2>
        </div>

        {/* Destination Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {destinations.packages.map((pkg, index) => (
            <article
              key={pkg.id}
              className={`group bg-white border border-border rounded-2xl overflow-hidden hover:-translate-y-1.5 hover:shadow-2xl hover:border-secondary transition-all duration-300 ${
                pkg.hero ? 'lg:col-span-2' : ''
              }`}
              data-reveal
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Image */}
              <div className="aspect-[4/3] overflow-hidden bg-surface relative">
                <img
                  src={pkg.image}
                  alt={pkg.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {/* Badge Overlay */}
                <div className="absolute top-4 left-4">
                  <span className="bg-primary/90 backdrop-blur-sm text-white text-xs uppercase tracking-wide px-3 py-1.5 rounded-full font-medium">
                    {pkg.badge}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="font-serif font-semibold text-2xl md:text-3xl text-text mb-2 group-hover:text-primary transition-colors">
                  {pkg.title}
                </h3>
                <p className="text-base text-text-muted leading-relaxed mb-4 line-clamp-2">
                  {pkg.description}
                </p>

                {/* Pricing Row */}
                <div className="flex justify-between items-center pt-4 border-t border-border">
                  <span className="text-xl font-semibold text-primary">
                    {pkg.price}
                  </span>
                  <a
                    href="#contact"
                    className="text-accent hover:underline font-medium inline-flex items-center gap-1 group/link"
                  >
                    View package
                    <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
