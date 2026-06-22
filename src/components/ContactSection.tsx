import { useState, FormEvent } from 'react';
import { Phone, MessageCircle, Clock, Send } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export default function ContactSection() {
  const { contact } = siteContent;
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setSubmitStatus('success');
    setFormData({ name: '', email: '', phone: '', message: '' });
    
    setTimeout(() => setSubmitStatus('idle'), 5000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <section id="contact" className="bg-background py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center mb-12" data-reveal>
          <h2 className="font-serif font-semibold text-4xl md:text-5xl text-text tracking-tight mb-4">
            {contact.title}
          </h2>
          <p className="text-lg text-text-muted max-w-2xl mx-auto">
            {contact.subtitle}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 mt-12">
          {/* Contact Info */}
          <div data-reveal>
            <div className="bg-white p-8 rounded-2xl border border-border space-y-6">
              <h3 className="font-serif font-semibold text-2xl text-text mb-6">
                Get in Touch
              </h3>

              {/* Phone */}
              <a
                href={`tel:${contact.phone}`}
                className="flex items-start gap-4 group hover:bg-surface/50 p-4 rounded-xl transition-colors"
              >
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary flex-shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-medium text-text mb-1">Phone</p>
                  <p className="text-text-muted group-hover:text-primary transition-colors">
                    {contact.phone}
                  </p>
                </div>
              </a>

              {/* WhatsApp */}
              <a
                href={`https://wa.me/${contact.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-4 group hover:bg-surface/50 p-4 rounded-xl transition-colors"
              >
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary flex-shrink-0">
                  <MessageCircle className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-medium text-text mb-1">WhatsApp</p>
                  <p className="text-text-muted group-hover:text-primary transition-colors">
                    Chat with us instantly
                  </p>
                </div>
              </a>

              {/* Hours */}
              <div className="flex items-start gap-4 p-4">
                <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center text-secondary flex-shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-medium text-text mb-1">Operating Hours</p>
                  <p className="text-text-muted">
                    {contact.hours}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div data-reveal style={{ animationDelay: '0.1s' }}>
            <form onSubmit={handleSubmit} className="bg-white p-8 rounded-2xl border border-border space-y-5">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-text mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder={contact.form.namePlaceholder}
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background text-text placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-text mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder={contact.form.emailPlaceholder}
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background text-text placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-text mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder={contact.form.phonePlaceholder}
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background text-text placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-text mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  placeholder={contact.form.messagePlaceholder}
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background text-text placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-accent text-white px-8 py-4 rounded-full font-medium hover:scale-[1.02] transition-transform shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  'Sending...'
                ) : (
                  <>
                    {contact.form.submitButton}
                    <Send className="w-4 h-4" />
                  </>
                )}
              </button>

              {submitStatus === 'success' && (
                <p className="text-primary text-sm text-center">
                  Thank you! We'll get back to you soon.
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
