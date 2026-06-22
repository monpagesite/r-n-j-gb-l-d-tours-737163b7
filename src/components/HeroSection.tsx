import { Phone, MessageCircle } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export default function HeroSection() {
  const { hero } = siteContent;

  return (
    <section id="hero" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background to-surface -z-10" />
      
      {/* Grain Texture Overlay */}
      <div className="absolute inset-0 opacity-[0.03] -z-10" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
      }} />

      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-24">
        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16 items-center">
          {/* Left Content (60%) */}
          <div className="lg:col-span-3" data-reveal>
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
              {hero.badge}
            </div>

            {/* Headline */}
            <h1 className="font-serif font-bold text-5xl md:text-6xl lg:text-7xl text-text leading-[1.15] tracking-tight mb-6 max-w-2xl">
              {hero.headline}
            </h1>

            {/* Subtext */}
            <p className="text-lg md:text-xl text-text-muted leading-relaxed mb-8 max-w-xl">
              {hero.subtext}
            </p>

            {/* CTA Row */}
            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <a
                href="#contact"
                className="bg-accent text-white px-8 py-4 rounded-full text-base font-medium hover:scale-[1.02] transition-transform shadow-lg inline-flex items-center justify-center"
              >
                {hero.ctaPrimary}
              </a>
              <a
                href="#destinations"
                className="text-primary underline decoration-2 hover:text-secondary transition-colors px-8 py-4 inline-flex items-center justify-center text-base font-medium"
              >
                {hero.ctaSecondary}
              </a>
            </div>

            {/* Contact Strip */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6 text-sm text-text-muted">
              <a
                href={`tel:${siteContent.business.phone}`}
                className="flex items-center gap-2 hover:text-primary transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span>{hero.phone}</span>
              </a>
              <a
                href={`https://wa.me/${siteContent.business.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-primary hover:text-secondary transition-colors font-medium"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{hero.whatsapp}</span>
              </a>
            </div>
          </div>

          {/* Right Decorative (40%) */}
          <div className="lg:col-span-2 relative h-[400px] lg:h-[600px]" data-reveal>
            {/* Large Circle */}
            <div className="absolute top-1/4 right-0 w-[300px] h-[300px] lg:w-[400px] lg:h-[400px] rounded-full bg-primary opacity-20 blur-3xl" />
            
            {/* Small Circle */}
            <div className="absolute bottom-1/4 left-0 w-[200px] h-[200px] lg:w-[280px] lg:h-[280px] rounded-full bg-secondary opacity-30 blur-2xl" />
            
            {/* Accent Circle */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[180px] h-[180px] lg:w-[240px] lg:h-[240px] rounded-full bg-accent opacity-10 blur-xl" />
          </div>
        </div>
      </div>
    </section>
  );
}
