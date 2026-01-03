import { useLanguage } from '@/hooks/useLanguage';
import { Link } from 'react-router-dom';
import { Github, Twitter, Instagram, Youtube } from 'lucide-react';

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="relative py-16 border-t border-border/30">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-neon-cyan to-neon-purple flex items-center justify-center">
                <span className="text-primary-foreground font-orbitron font-bold text-xl">C</span>
              </div>
              <span className="font-orbitron text-xl font-bold gradient-text">
                CharacterForge
              </span>
            </Link>
            <p className="text-muted-foreground max-w-sm mb-6">
              {t.footer.description}
            </p>
            
            {/* Social Links */}
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-lg bg-card hover:bg-neon-cyan/20 flex items-center justify-center transition-colors border border-border/50 hover:border-neon-cyan/50">
                <Twitter className="w-5 h-5 text-muted-foreground hover:text-neon-cyan" />
              </a>
              <a href="#" className="w-10 h-10 rounded-lg bg-card hover:bg-neon-purple/20 flex items-center justify-center transition-colors border border-border/50 hover:border-neon-purple/50">
                <Instagram className="w-5 h-5 text-muted-foreground hover:text-neon-purple" />
              </a>
              <a href="#" className="w-10 h-10 rounded-lg bg-card hover:bg-neon-pink/20 flex items-center justify-center transition-colors border border-border/50 hover:border-neon-pink/50">
                <Youtube className="w-5 h-5 text-muted-foreground hover:text-neon-pink" />
              </a>
              <a href="#" className="w-10 h-10 rounded-lg bg-card hover:bg-foreground/10 flex items-center justify-center transition-colors border border-border/50 hover:border-foreground/50">
                <Github className="w-5 h-5 text-muted-foreground hover:text-foreground" />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-orbitron font-bold mb-4 text-neon-cyan">{t.footer.links}</h4>
            <ul className="space-y-3">
              <li><a href="#features" className="text-muted-foreground hover:text-foreground transition-colors">{t.nav.features}</a></li>
              <li><a href="#gallery" className="text-muted-foreground hover:text-foreground transition-colors">{t.nav.gallery}</a></li>
              <li><a href="#pricing" className="text-muted-foreground hover:text-foreground transition-colors">{t.nav.pricing}</a></li>
              <li><Link to="/admin" className="text-muted-foreground hover:text-foreground transition-colors">{t.nav.admin}</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-orbitron font-bold mb-4 text-neon-purple">Contato</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-muted-foreground hover:text-foreground transition-colors">Suporte</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-foreground transition-colors">FAQ</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-foreground transition-colors">Blog</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-foreground transition-colors">API Docs</a></li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-border/30 mt-12 pt-8 text-center text-muted-foreground text-sm">
          {t.footer.copyright}
        </div>
      </div>
    </footer>
  );
}
