import { Quote } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export default function TestimonialsSection() {
  const { testimonials } = siteContent;

  return (
    <section id="testimonials" className="bg-background py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center mb-12" data-reveal>
          <h2 className="font-serif font-semibold text-4xl md:text-5xl text-text tracking-tight mb-4">
            {testimonials.title}
          </h2>
          <p className="text-lg text-text-muted max-w-2xl mx-auto">
            {testimonials.subtitle}
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
          {testimonials.stories.map((story, index) => (
            <article
              key={story.author}
              className="bg-white p-8 md:p-10 rounded-2xl border border-border relative"
              data-reveal
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Quote Icon */}
              <div className="absolute top-8 right-8 text-secondary/20">
                <Quote className="w-12 h-12" />
              </div>

              {/* Quote Text */}
              <blockquote className="text-base md:text-lg text-text leading-relaxed mb-6 relative z-10">
                "{story.quote}"
              </blockquote>

              {/* Author */}
              <div className="flex items-center gap-4">
                <img
                  src={story.avatar}
                  alt={story.author}
                  className="w-12 h-12 rounded-full object-cover border-2 border-border"
                />
                <div>
                  <p className="font-semibold text-text">{story.author}</p>
                  <p className="text-sm text-text-muted">{story.role}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
