import { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Destinations', href: '#destinations' },
    { label: 'Why Us', href: '#why-choose' },
    { label: 'Testimonials', href: '#testimonials' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-background/95 backdrop-blur-md shadow-sm' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a href="#hero" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white font-serif text-xl font-bold">
              Ì
            </div>
            <span className="font-serif font-semibold text-lg md:text-xl text-text group-hover:text-primary transition-colors">
              Ìrìn Àjò Ìgbàlódé
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-text-muted hover:text-primary transition-colors text-sm font-medium"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href={`tel:${siteContent.business.phone}`}
              className="flex items-center gap-2 text-sm text-text-muted hover:text-primary transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span>{siteContent.business.phone}</span>
            </a>
            <a
              href="#contact"
              className="bg-accent text-white px-6 py-2.5 rounded-full text-sm font-medium hover:scale-105 transition-transform shadow-lg"
            >
              Book Now
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-2 text-text hover:text-primary transition-colors"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden bg-background border-t border-border">
          <nav className="max-w-7xl mx-auto px-6 py-6 flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className="text-text-muted hover:text-primary transition-colors text-base font-medium py-2"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-4 border-t border-border flex flex-col gap-3">
              <a
                href={`tel:${siteContent.business.phone}`}
                className="flex items-center gap-2 text-sm text-text-muted"
              >
                <Phone className="w-4 h-4" />
                <span>{siteContent.business.phone}</span>
              </a>
              <a
                href="#contact"
                onClick={() => setIsMenuOpen(false)}
                className="bg-accent text-white px-6 py-3 rounded-full text-sm font-medium text-center shadow-lg"
              >
                Book Now
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
