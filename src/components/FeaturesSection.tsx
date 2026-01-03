import { useLanguage } from '@/hooks/useLanguage';
import { Palette, Box, Download, Sparkles } from 'lucide-react';

export function FeaturesSection() {
  const { t } = useLanguage();

  const features = [
    {
      icon: Box,
      title: t.features.feature1.title,
      description: t.features.feature1.description,
      color: 'neon-cyan',
      gradient: 'from-neon-cyan/20 to-neon-cyan/5',
    },
    {
      icon: Palette,
      title: t.features.feature2.title,
      description: t.features.feature2.description,
      color: 'neon-purple',
      gradient: 'from-neon-purple/20 to-neon-purple/5',
    },
    {
      icon: Download,
      title: t.features.feature3.title,
      description: t.features.feature3.description,
      color: 'neon-pink',
      gradient: 'from-neon-pink/20 to-neon-pink/5',
    },
    {
      icon: Sparkles,
      title: t.features.feature4.title,
      description: t.features.feature4.description,
      color: 'neon-green',
      gradient: 'from-neon-green/20 to-neon-green/5',
    },
  ];

  return (
    <section id="features" className="py-24 relative">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-neon-purple/5 to-transparent" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-orbitron font-bold mb-4 animate-fade-in">
            <span className="gradient-text">{t.features.title}</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto animate-fade-in" style={{ animationDelay: '0.1s' }}>
            {t.features.subtitle}
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="group relative bg-card/50 backdrop-blur-sm rounded-2xl p-6 border border-border/50 card-hover animate-fade-in"
              style={{ animationDelay: `${0.1 * (index + 1)}s` }}
            >
              {/* Gradient Background on Hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
              
              {/* Icon */}
              <div className={`relative w-14 h-14 rounded-xl bg-${feature.color}/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className={`w-7 h-7 text-${feature.color}`} />
              </div>
              
              {/* Content */}
              <h3 className="relative text-xl font-orbitron font-bold mb-2">{feature.title}</h3>
              <p className="relative text-muted-foreground text-sm">{feature.description}</p>

              {/* Decorative Corner */}
              <div className={`absolute top-0 right-0 w-16 h-16 bg-${feature.color}/10 rounded-bl-3xl rounded-tr-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
