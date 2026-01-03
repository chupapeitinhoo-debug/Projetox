import { useLanguage } from '@/hooks/useLanguage';
import { Button } from '@/components/ui/button';
import { ArrowRight, Play } from 'lucide-react';
import heroCharacter from '@/assets/hero-character.png';

export function HeroSection() {
  const { t } = useLanguage();

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 cyber-grid opacity-30" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-neon-cyan/20 rounded-full blur-[100px] animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-neon-purple/20 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: '1s' }} />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="text-center lg:text-left space-y-6">
            <div className="inline-block px-4 py-2 rounded-full bg-neon-purple/20 border border-neon-purple/50 text-neon-purple text-sm font-medium animate-fade-in">
              🎮 Plataforma #1 para Criação de Personagens
            </div>
            
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-orbitron font-bold leading-tight animate-fade-in" style={{ animationDelay: '0.1s' }}>
              <span className="gradient-text">{t.hero.title}</span>
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground max-w-xl mx-auto lg:mx-0 animate-fade-in" style={{ animationDelay: '0.2s' }}>
              {t.hero.subtitle}
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start animate-fade-in" style={{ animationDelay: '0.3s' }}>
              <Button 
                size="lg" 
                className="bg-gradient-to-r from-neon-cyan to-neon-purple hover:opacity-90 text-primary-foreground font-bold text-lg px-8 py-6 btn-neon pulse-glow"
              >
                {t.hero.cta}
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              
              <Button 
                size="lg" 
                variant="outline" 
                className="border-neon-pink/50 text-neon-pink hover:bg-neon-pink/10 font-bold text-lg px-8 py-6"
              >
                <Play className="mr-2 w-5 h-5" />
                {t.hero.ctaSecondary}
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-border/30 animate-fade-in" style={{ animationDelay: '0.4s' }}>
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-orbitron font-bold text-neon-cyan">50K+</div>
                <div className="text-sm text-muted-foreground">Personagens</div>
              </div>
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-orbitron font-bold text-neon-purple">10K+</div>
                <div className="text-sm text-muted-foreground">Usuários</div>
              </div>
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-orbitron font-bold text-neon-pink">500+</div>
                <div className="text-sm text-muted-foreground">Texturas</div>
              </div>
            </div>
          </div>

          {/* Hero Character Image */}
          <div className="relative animate-fade-in" style={{ animationDelay: '0.5s' }}>
            <div className="relative">
              {/* Glow Effect Behind Character */}
              <div className="absolute inset-0 bg-gradient-to-br from-neon-cyan/30 to-neon-purple/30 rounded-3xl blur-3xl transform scale-90" />
              
              {/* Rotating Border Effect */}
              <div className="absolute -inset-1 bg-gradient-to-r from-neon-cyan via-neon-purple to-neon-pink rounded-3xl opacity-50 animate-rotate-slow blur-sm" />
              
              {/* Character Image */}
              <div className="relative bg-card/50 rounded-3xl p-4 backdrop-blur-sm border border-border/50 overflow-hidden">
                <img 
                  src={heroCharacter} 
                  alt="Hero Character" 
                  className="w-full h-auto rounded-2xl character-glow float-animation"
                />
                
                {/* Scan Line Effect */}
                <div className="absolute inset-0 scan-line pointer-events-none" />
              </div>
            </div>

            {/* Floating UI Elements */}
            <div className="absolute -top-4 -right-4 bg-card/90 backdrop-blur-sm rounded-xl p-3 border border-neon-green/50 animate-float shadow-lg">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-neon-green animate-pulse" />
                <span className="text-sm font-medium text-neon-green">Online</span>
              </div>
            </div>

            <div className="absolute -bottom-4 -left-4 bg-card/90 backdrop-blur-sm rounded-xl p-3 border border-neon-cyan/50 animate-float shadow-lg" style={{ animationDelay: '0.5s' }}>
              <div className="text-sm">
                <span className="text-muted-foreground">Level:</span>
                <span className="text-neon-cyan font-bold ml-1">MAX</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
