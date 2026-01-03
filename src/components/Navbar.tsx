import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '@/hooks/useLanguage';
import { Button } from '@/components/ui/button';
import { Menu, X, Globe } from 'lucide-react';
import { useState } from 'react';

export function Navbar() {
  const { t, language, setLanguage } = useLanguage();
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const toggleLanguage = () => {
    setLanguage(language === 'pt' ? 'en' : 'pt');
  };

  const navLinks = [
    { href: '/', label: t.nav.home },
    { href: '/#features', label: t.nav.features },
    { href: '/#gallery', label: t.nav.gallery },
    { href: '/#pricing', label: t.nav.pricing },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border/50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-neon-cyan to-neon-purple flex items-center justify-center">
              <span className="text-primary-foreground font-orbitron font-bold text-xl">C</span>
            </div>
            <span className="font-orbitron text-xl font-bold gradient-text hidden sm:block">
              CharacterForge
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-muted-foreground hover:text-primary transition-colors font-medium"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3">
            {/* Language Toggle */}
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleLanguage}
              className="text-muted-foreground hover:text-primary"
            >
              <Globe className="w-5 h-5" />
              <span className="ml-1 text-xs font-bold">{language.toUpperCase()}</span>
            </Button>

            {/* Admin Link */}
            <Link to="/admin">
              <Button variant="outline" size="sm" className="border-neon-purple/50 text-neon-purple hover:bg-neon-purple/10">
                {t.nav.admin}
              </Button>
            </Link>

            {/* CTA Button */}
            <Button className="bg-gradient-to-r from-neon-cyan to-neon-purple hover:opacity-90 text-primary-foreground font-semibold hidden sm:flex">
              {t.hero.cta}
            </Button>

            {/* Mobile Menu Toggle */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X /> : <Menu />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden py-4 border-t border-border/50 animate-fade-in">
            <div className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-muted-foreground hover:text-primary transition-colors font-medium py-2"
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <Button className="bg-gradient-to-r from-neon-cyan to-neon-purple hover:opacity-90 text-primary-foreground font-semibold mt-2">
                {t.hero.cta}
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
