'use client';
import React, { useEffect, useRef } from 'react';
import Icon from '@/components/ui/AppIcon';

const steps = [
  {
    id: '1',
    number: '01',
    title: 'Instalação e Configuração',
    description:
      'Nossa equipe instala as câmeras LPR e o gateway de pagamento Pix em até 48 horas. Integração com cancelas existentes via API. Nenhuma obra necessária — apenas conexão de rede.',
    icon: 'WrenchScrewdriverIcon',
    color: 'text-green-400',
    borderColor: 'border-green-400',
    bgColor: 'bg-green-400/10',
    shadowColor: 'rgba(74, 222, 128, 0.8)',
    badge: 'Onboarding',
    badgeClass: 'text-green-400 border-green-400/30 bg-green-400/10',
    visual: {
      icon: 'WrenchScrewdriverIcon',
      label: 'Setup Concluído',
      sublabel: '48h · Sem Obras',
      color: 'text-green-400',
    },
  },
  {
    id: '2',
    number: '02',
    title: 'Automação em Operação',
    description:
      'As câmeras reconhecem placas em 0,3s. O QR Code é gerado automaticamente no ticket digital. O Pix é cobrado ao final da permanência — tudo sem intervenção humana.',
    icon: 'BoltIcon',
    color: 'text-primary',
    borderColor: 'border-primary',
    bgColor: 'bg-primary/10',
    shadowColor: 'rgba(0, 212, 255, 0.8)',
    badge: 'Automação',
    badgeClass: 'text-primary border-primary/30 bg-primary/10',
    visual: {
      icon: 'BoltIcon',
      label: 'Automação Ativa',
      sublabel: '0,3s por veículo',
      color: 'text-primary',
    },
  },
  {
    id: '3',
    number: '03',
    title: 'Dashboard e Relatórios',
    description:
      'Acompanhe ocupação, receita e anomalias em tempo real pelo dashboard web ou app mobile. Relatórios financeiros automáticos toda segunda-feira no seu e-mail.',
    icon: 'ChartBarSquareIcon',
    color: 'text-purple-400',
    borderColor: 'border-purple-400',
    bgColor: 'bg-purple-400/10',
    shadowColor: 'rgba(168, 85, 247, 0.8)',
    badge: 'Analytics',
    badgeClass: 'text-purple-400 border-purple-400/30 bg-purple-400/10',
    visual: {
      icon: 'ChartBarSquareIcon',
      label: 'Relatório Gerado',
      sublabel: 'Segunda-feira · 08:00',
      color: 'text-purple-400',
    },
  },
];

export default function HowItWorksSection() {
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);
  const indicatorRefs = useRef<(HTMLDivElement | null)[]>([]);
  const titleRefs = useRef<(HTMLHeadingElement | null)[]>([]);
  const imgRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const step = entry.target.getAttribute('data-step');
          if (!step) return;
          const idx = parseInt(step) - 1;

          if (entry.isIntersecting) {
            indicatorRefs.current.forEach((ind, i) => {
              if (!ind) return;
              const line = ind.querySelector('.step-indicator-line') as HTMLElement;
              const text = ind.querySelector('.step-nav-text') as HTMLElement;
              const title = ind.querySelector('h3') as HTMLElement;
              if (i === idx) {
                if (line) line.style.height = '100%';
                if (text) text.classList.add('active');
                if (title) { title.classList.add('text-foreground'); title.classList.remove('text-muted-foreground'); }
              } else {
                if (line) line.style.height = '0%';
                if (text) text.classList.remove('active');
                if (title) { title.classList.remove('text-foreground'); title.classList.add('text-muted-foreground'); }
              }
            });

            imgRefs.current.forEach((img, i) => {
              if (!img) return;
              if (i === idx) img.classList.add('active-img');
              else img.classList.remove('active-img');
            });
          }
        });
      },
      { rootMargin: '-40% 0px -40% 0px' }
    );

    stepRefs.current.forEach((step) => { if (step) observer.observe(step); });
    return () => observer.disconnect();
  }, []);

  return (
    <section id="como-funciona" className="border-t border-border bg-secondary/20 relative z-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center pt-20 pb-16">
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-primary border border-primary/20 bg-primary/5 rounded-full px-4 py-2 mb-6">
            <Icon name="Cog6ToothIcon" size={14} />
            Como Funciona
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tighter text-foreground mb-4">
            Do zero à{' '}
            <span className="text-shimmer-cyan">automação completa</span>
            <br />em 3 passos
          </h2>
        </div>

        <div className="flex flex-col lg:flex-row">
          {/* Sticky left */}
          <div className="lg:w-1/2 lg:h-screen sticky top-0 flex flex-col justify-center py-12 lg:py-0 lg:pr-16 border-r border-border/0 lg:border-border">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tighter text-shimmer-cyan mb-10 uppercase hidden lg:block">
              Como<br /><span className="text-muted-foreground">Funciona</span>
            </h2>

            {/* Step nav indicators (desktop) */}
            <div className="hidden lg:block border-l border-border/30 mb-10 pl-6 relative space-y-6">
              <div className="vertical-beam" />
              {steps.map((step, i) => (
                <div
                  key={step.id}
                  ref={(el) => { indicatorRefs.current[i] = el; }}
                  className="step-trigger flex items-center gap-6"
                  data-step={step.id}
                >
                  <div
                    className="step-indicator-line absolute top-0 left-[-1px] w-0.5"
                    style={{ height: '0%', boxShadow: `0 0 15px ${step.shadowColor}` }}
                  />
                  <div>
                    <h3 className="text-lg uppercase tracking-widest font-sans font-semibold transition-colors duration-500 text-muted-foreground">
                      {step.number} / {step.title}
                    </h3>
                    <p className="step-nav-text text-sm text-muted-foreground font-sans" />
                  </div>
                </div>
              ))}
            </div>

            {/* Visual panel (desktop) */}
            <div className="w-full aspect-video bg-secondary rounded-lg border border-border relative overflow-hidden hidden lg:block shadow-xl">
              {steps.map((step, i) => (
                <div
                  key={step.id}
                  ref={(el) => { imgRefs.current[i] = el; }}
                  className="workflow-img-panel absolute inset-0 flex items-center justify-center bg-secondary z-20"
                  data-step={step.id}
                >
                  <div className="absolute inset-0 grid-overlay-bg opacity-50" />
                  <div className="absolute inset-0 bg-gradient-to-t from-secondary via-transparent to-transparent" />
                  <div className="relative z-10 text-center">
                    <div className={`w-16 h-16 rounded-2xl ${step.bgColor} border ${step.borderColor}/30 flex items-center justify-center mx-auto mb-4`}>
                      <Icon name={step.icon as 'BoltIcon'} size={32} className={step.color} />
                    </div>
                    <div className={`font-mono text-xs uppercase tracking-widest border px-4 py-2 rounded-full backdrop-blur-md ${step.badgeClass}`}>
                      {step.visual.label}
                    </div>
                    <div className="font-mono text-xs text-muted-foreground mt-2">
                      {step.visual.sublabel}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Scrolling right */}
          <div className="lg:w-1/2">
            <div className="h-0 lg:h-[10vh]" />
            {steps.map((step, i) => (
              <div
                key={step.id}
                ref={(el) => { stepRefs.current[i] = el; }}
                className="workflow-step-content min-h-[50vh] lg:min-h-[60vh] flex flex-col justify-center px-0 lg:px-16 py-12 lg:py-16 border-b border-border relative"
                data-step={step.id}
              >
                {/* SVG noodle */}
                <div className="absolute left-0 lg:left-6 top-0 bottom-0 w-8 hidden lg:block">
                  <svg className="w-full h-full overflow-visible" preserveAspectRatio="none">
                    <path
                      d={i === 0 ? 'M 1 0 V 45 C 1 80 30 80 40 80' : 'M 1 45 V 85 C 1 120 30 120 40 120'}
                      className="noodle-line"
                      vectorEffect="non-scaling-stroke"
                    />
                    <path
                      d={i === 0 ? 'M 1 0 V 45 C 1 80 30 80 40 80' : 'M 1 45 V 85 C 1 120 30 120 40 120'}
                      className="noodle-beam-path"
                      vectorEffect="non-scaling-stroke"
                      style={{ animationDelay: `${i}s` }}
                    />
                  </svg>
                </div>

                <div className="relative lg:pl-10">
                  <span className="text-8xl font-extrabold text-foreground/5 absolute -left-2 -top-6 select-none font-mono">
                    {step.number}
                  </span>

                  <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-5 tracking-tight relative z-10">
                    {step.title}
                  </h3>

                  {/* Mobile visual */}
                  <div className="w-full aspect-video bg-secondary border border-border rounded-lg relative overflow-hidden mb-8 block lg:hidden">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className={`w-12 h-12 rounded-xl ${step.bgColor} flex items-center justify-center`}>
                        <Icon name={step.icon as 'BoltIcon'} size={24} className={step.color} />
                      </div>
                    </div>
                  </div>

                  <p className="text-muted-foreground leading-relaxed mb-6 font-sans relative z-10">
                    {step.description}
                  </p>

                  <div className={`inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest border px-3 py-1.5 rounded-full ${step.badgeClass}`}>
                    <div className={`w-1.5 h-1.5 rounded-full ${step.bgColor.replace('bg-', 'bg-').replace('/10', '')} status-dot-active`} />
                    {step.badge}
                  </div>
                </div>
              </div>
            ))}
            <div className="h-0 lg:h-[10vh]" />
          </div>
        </div>
      </div>
    </section>
  );
}