import { useLanguage } from '@/hooks/useLanguage';
import { Button } from '@/components/ui/button';
import { Check, Sparkles } from 'lucide-react';

export function PricingSection() {
  const { t } = useLanguage();

  const plans = [
    {
      name: t.pricing.free.name,
      price: t.pricing.free.price,
      period: '/mês',
      features: t.pricing.free.features,
      cta: t.pricing.free.cta,
      color: 'neon-cyan',
      popular: false,
    },
    {
      name: t.pricing.pro.name,
      price: t.pricing.pro.price,
      period: '/mês',
      features: t.pricing.pro.features,
      cta: t.pricing.pro.cta,
      color: 'neon-purple',
      popular: true,
    },
    {
      name: t.pricing.enterprise.name,
      price: t.pricing.enterprise.price,
      period: '',
      features: t.pricing.enterprise.features,
      cta: t.pricing.enterprise.cta,
      color: 'neon-pink',
      popular: false,
    },
  ];

  return (
    <section id="pricing" className="py-24 relative">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-neon-cyan/5 to-transparent" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-orbitron font-bold mb-4 animate-fade-in">
            <span className="gradient-text">{t.pricing.title}</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto animate-fade-in" style={{ animationDelay: '0.1s' }}>
            {t.pricing.subtitle}
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {plans.map((plan, index) => (
            <div
              key={plan.name}
              className={`relative bg-card/50 backdrop-blur-sm rounded-2xl p-8 border animate-fade-in ${
                plan.popular 
                  ? 'border-neon-purple/50 scale-105' 
                  : 'border-border/50'
              }`}
              style={{ animationDelay: `${0.1 * (index + 1)}s` }}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-neon-purple to-neon-pink px-4 py-1 rounded-full flex items-center gap-1">
                  <Sparkles className="w-4 h-4" />
                  <span className="text-sm font-bold">POPULAR</span>
                </div>
              )}

              {/* Plan Header */}
              <div className="text-center mb-8">
                <h3 className={`text-xl font-orbitron font-bold mb-2 text-${plan.color}`}>
                  {plan.name}
                </h3>
                <div className="flex items-baseline justify-center gap-1">
                  <span className="text-4xl font-orbitron font-bold">{plan.price}</span>
                  <span className="text-muted-foreground">{plan.period}</span>
                </div>
              </div>

              {/* Features */}
              <ul className="space-y-4 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3">
                    <div className={`w-5 h-5 rounded-full bg-${plan.color}/20 flex items-center justify-center flex-shrink-0`}>
                      <Check className={`w-3 h-3 text-${plan.color}`} />
                    </div>
                    <span className="text-sm text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <Button
                className={`w-full font-bold ${
                  plan.popular
                    ? 'bg-gradient-to-r from-neon-purple to-neon-pink hover:opacity-90'
                    : `border-${plan.color}/50 text-${plan.color} hover:bg-${plan.color}/10`
                }`}
                variant={plan.popular ? 'default' : 'outline'}
              >
                {plan.cta}
              </Button>

              {/* Decorative Glow */}
              {plan.popular && (
                <div className="absolute inset-0 -z-10 bg-gradient-to-br from-neon-purple/20 to-neon-pink/20 rounded-2xl blur-xl" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
