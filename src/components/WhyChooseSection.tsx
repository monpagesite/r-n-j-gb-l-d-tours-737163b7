import { Users, DollarSign, Shield } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const iconMap = {
  Users: Users,
  DollarSign: DollarSign,
  Shield: Shield,
};

export default function WhyChooseSection() {
  const { whyChoose } = siteContent;

  return (
    <section id="why-choose" className="bg-surface py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center mb-12" data-reveal>
          <h2 className="font-serif font-semibold text-4xl md:text-5xl text-text tracking-tight mb-4">
            {whyChoose.title}
          </h2>
          <p className="text-lg text-text-muted max-w-2xl mx-auto">
            {whyChoose.subtitle}
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          {whyChoose.features.map((feature, index) => {
            const IconComponent = iconMap[feature.icon as keyof typeof iconMap];
            
            return (
              <article
                key={feature.title}
                className="bg-white p-8 rounded-2xl border border-border"
                data-reveal
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Icon */}
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-4">
                  <IconComponent className="w-7 h-7" />
                </div>

                {/* Title */}
                <h3 className="font-serif font-semibold text-2xl text-text mb-3">
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="text-base text-text-muted leading-relaxed">
                  {feature.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
