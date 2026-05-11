'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';

const plans = [
  {
    name: 'Básico',
    tagline: 'Para estacionamentos pequenos',
    price: { monthly: 'R$ 297', annual: 'R$ 247' },
    highlight: false,
    features: [
      'Até 1 câmera LPR',
      'Até 50 vagas',
      'Pagamento Pix integrado',
      'Dashboard básico',
      'Relatório semanal por e-mail',
      'Suporte via chat (horário comercial)',
    ],
    cta: 'Começar Grátis',
    ctaHref: '#demo',
    icon: 'BuildingOfficeIcon',
  },
  {
    name: 'Profissional',
    tagline: 'Para operações em crescimento',
    price: { monthly: 'R$ 597', annual: 'R$ 497' },
    highlight: true,
    features: [
      'Até 4 câmeras LPR',
      'Vagas ilimitadas',
      'Pix + QR Code + Mensalistas',
      'Dashboard avançado ao vivo',
      'Relatórios personalizados',
      'API REST para integração',
      'Suporte prioritário 24/7',
      'App mobile incluso',
    ],
    cta: 'Solicitar Demo',
    ctaHref: '#demo',
    icon: 'BuildingStorefrontIcon',
  },
  {
    name: 'Enterprise',
    tagline: 'Para redes e grandes operadores',
    price: { monthly: 'Sob consulta', annual: 'Sob consulta' },
    highlight: false,
    features: [
      'Câmeras ilimitadas',
      'Multi-unidades em um painel',
      'Integrações customizadas',
      'SLA garantido 99,9%',
      'Gerente de conta dedicado',
      'Treinamento presencial',
      'Contrato personalizado',
    ],
    cta: 'Falar com Vendas',
    ctaHref: '#demo',
    icon: 'BuildingLibraryIcon',
  },
];

export default function PricingSection() {
  const [annual, setAnnual] = useState(false);

  return (
    <section id="planos" className="py-20 border-t border-border relative">
      <div className="absolute inset-0 grid-overlay-bg pointer-events-none opacity-30" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-primary border border-primary/20 bg-primary/5 rounded-full px-4 py-2 mb-6">
            <Icon name="CreditCardIcon" size={14} />
            Planos e Preços
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tighter text-foreground mb-4">
            Preços <span className="text-gradient-cyan">transparentes</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto mb-8">
            Sem taxa de setup. Sem contrato de fidelidade. Cancele quando quiser.
          </p>

          {/* Toggle */}
          <div className="inline-flex items-center gap-4 bg-secondary rounded-full p-1 border border-border">
            <button
              onClick={() => setAnnual(false)}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
                !annual ? 'bg-primary text-primary-foreground glow-cyan' : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              Mensal
            </button>
            <button
              onClick={() => setAnnual(true)}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300 flex items-center gap-2 ${
                annual ? 'bg-primary text-primary-foreground glow-cyan' : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              Anual
              <span className="text-xs bg-green-400/20 text-green-400 border border-green-400/30 px-2 py-0.5 rounded-full">
                -17%
              </span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map((plan, i) => (
            <div
              key={plan.name}
              className={`relative flex flex-col rounded-2xl overflow-hidden transition-all duration-500 hover:scale-[1.02] ${
                plan.highlight
                  ? 'border border-primary/40 bg-primary/5 glow-cyan' :'border border-border card-glass'
              }`}
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              {plan.highlight && (
                <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-primary to-transparent" />
              )}
              {plan.highlight && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 font-mono text-xs uppercase tracking-widest text-primary-foreground bg-primary px-4 py-1 rounded-full">
                  Mais Popular
                </div>
              )}

              <div className="p-8">
                <div className="flex items-center gap-3 mb-4">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${plan.highlight ? 'bg-primary/20 border border-primary/30' : 'bg-secondary border border-border'}`}>
                    <Icon name={plan.icon as 'BuildingOfficeIcon'} size={20} className={plan.highlight ? 'text-primary' : 'text-muted-foreground'} />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-foreground">{plan.name}</h3>
                    <p className="text-xs text-muted-foreground">{plan.tagline}</p>
                  </div>
                </div>

                <div className="mb-6">
                  <div className={`font-mono text-3xl font-bold ${plan.highlight ? 'text-primary glow-cyan-text' : 'text-foreground'}`}>
                    {annual ? plan.price.annual : plan.price.monthly}
                  </div>
                  {plan.price.monthly !== 'Sob consulta' && (
                    <div className="font-mono text-xs text-muted-foreground mt-1">/mês · faturado {annual ? 'anualmente' : 'mensalmente'}</div>
                  )}
                </div>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3 text-sm text-muted-foreground">
                      <Icon name="CheckIcon" size={16} className="text-primary mt-0.5 shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <Link
                  href={plan.ctaHref}
                  className={`w-full py-3 rounded-sm font-semibold text-sm tracking-wider uppercase text-center transition-all duration-300 flex items-center justify-center gap-2 ${
                    plan.highlight
                      ? 'bg-primary text-primary-foreground glow-cyan hover:scale-105'
                      : 'border border-border text-foreground hover:border-primary/40 hover:bg-primary/5'
                  }`}
                >
                  {plan.cta}
                  <Icon name="ArrowRightIcon" size={16} />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom note */}
        <div className="text-center mt-10">
          <p className="text-sm text-muted-foreground font-mono">
            Todos os planos incluem 14 dias de teste grátis · Sem cartão de crédito
          </p>
        </div>
      </div>
    </section>
  );
}