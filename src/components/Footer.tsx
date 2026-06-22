import { Phone, MessageCircle } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export default function Footer() {
  const { footer, business } = siteContent;

  return (
    <footer className="bg-text text-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand Column */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white font-serif text-xl font-bold">
                Ì
              </div>
              <span className="font-serif font-semibold text-lg">
                Ìrìn Àjò Ìgbàlódé
              </span>
            </div>
            <p className="text-sm text-white/70 leading-relaxed">
              {footer.about}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-3">
              {footer.quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-white/70 hover:text-secondary transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-serif font-semibold text-lg mb-4">Contact Us</h3>
            <div className="space-y-3">
              <a
                href={`tel:${business.phone}`}
                className="flex items-center gap-2 text-sm text-white/70 hover:text-secondary transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span>{business.phone}</span>
              </a>
              <a
                href={`https://wa.me/${business.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-white/70 hover:text-secondary transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Support</span>
              </a>
              <p className="text-sm text-white/50 mt-4">
                {business.hours}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10">
          <p className="text-sm text-white/50 text-center">
            {footer.copyright}
          </p>
        </div>
      </div>
    </footer>
  );
}
