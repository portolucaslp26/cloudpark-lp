'use client';
import React, { useEffect, useRef } from 'react';
import Icon from '@/components/ui/AppIcon';

// Stable QR code pattern — pre-computed to avoid hydration mismatch (no Math.random() in render)
const QR_PATTERN = [
  true, false, true, true, false,
  false, true, false, false, true,
  true, false, true, false, true,
  false, false, false, true, false,
  true, true, false, true, true,
];

const features = [
  {
    id: 'plate',
    title: 'Reconhecimento de Placa (LPR)',
    description: 'OCR em tempo real com precisão de 98,7%. Identifica veículos em menos de 0,3 segundos — sem cartão físico, sem totem.',
    stat: '0.3s',
    statLabel: 'tempo de leitura',
    icon: 'CameraIcon',
    colSpan: 'md:col-span-2',
    rowSpan: '',
    detail: (
      <div className="mt-6 font-mono text-xs space-y-2">
        {['ABC-1234 → AUTORIZADO ✓', 'XYZ-9876 → MENSALISTA ✓', 'DEF-5555 → BLOQUEADO ✗'].map((line, i) => (
          <div key={i} className={`flex items-center gap-2 px-3 py-2 rounded border ${
            line.includes('BLOQUEADO')
              ? 'border-red-500/30 bg-red-500/10 text-red-400' :'border-primary/20 bg-primary/5 text-primary'
          }`}>
            <div className={`w-1.5 h-1.5 rounded-full ${line.includes('BLOQUEADO') ? 'bg-red-400' : 'bg-primary status-dot-active'}`} />
            {line}
          </div>
        ))}
      </div>
    ),
  },
  {
    id: 'qr',
    title: 'Acesso por QR Code',
    description: 'Gere tickets digitais com QR Code criptografado. Escaneamento instantâneo pela câmera da cancela.',
    stat: '100%',
    statLabel: 'sem contato físico',
    icon: 'QrCodeIcon',
    colSpan: '',
    rowSpan: 'md:row-span-2',
    detail: (
      <div className="mt-6 flex justify-center">
        <div className="relative w-24 h-24 border-2 border-primary/40 rounded-lg overflow-hidden bg-secondary/50 flex items-center justify-center">
          <div className="grid grid-cols-5 gap-0.5 p-2 opacity-60">
            {QR_PATTERN.map((filled, i) => (
              <div key={i} className={`w-3 h-3 rounded-sm ${filled ? 'bg-primary' : 'bg-transparent'}`} />
            ))}
          </div>
          <div className="absolute w-full h-0.5 bg-primary/70 animate-scan-line" />
        </div>
      </div>
    ),
  },
  {
    id: 'pix',
    title: 'Pagamento Pix Integrado',
    description: 'Cobrança automática via Pix ao final da permanência. Sem maquininha, sem troco, sem filas.',
    stat: 'R$ 0',
    statLabel: 'taxa de transação',
    icon: 'BoltIcon',
    colSpan: '',
    rowSpan: '',
    detail: (
      <div className="mt-4 flex items-center gap-3 font-mono text-xs">
        <div className="flex-1 bg-secondary/60 rounded px-3 py-2 border border-border text-muted-foreground">
          Pix Copia e Cola...
        </div>
        <div className="bg-primary text-primary-foreground px-3 py-2 rounded font-bold text-xs">
          PAGAR
        </div>
      </div>
    ),
  },
  {
    id: 'logs',
    title: 'Logs em Tempo Real',
    description: 'Dashboard ao vivo com entrada, saída, ocupação e alertas de anomalias. Histórico completo exportável.',
    stat: '∞',
    statLabel: 'histórico retido',
    icon: 'ClockIcon',
    colSpan: '',
    rowSpan: '',
    detail: null,
  },
  {
    id: 'analytics',
    title: 'Analytics & Relatórios Avançados',
    description: 'Visualize picos de ocupação, receita por período, ticket médio e eficiência operacional. Exporte para Excel ou integre via API REST.',
    stat: 'API REST',
    statLabel: 'integração nativa',
    icon: 'ChartBarIcon',
    colSpan: 'md:col-span-3',
    rowSpan: '',
    detail: (
      <div className="mt-6 flex items-end gap-1 h-12">
        {[40, 65, 45, 80, 55, 90, 70, 85, 60, 95, 75, 88].map((h, i) => (
          <div
            key={i}
            className="flex-1 rounded-sm bg-primary/30 hover:bg-primary/60 transition-colors cursor-pointer"
            style={{ height: `${h}%`, transitionDelay: `${i * 50}ms` }}
          />
        ))}
      </div>
    ),
  },
];

export default function FeaturesSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const cards = sectionRef.current?.querySelectorAll('.feature-card');
    if (!cards) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -5% 0px' }
    );

    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="funcionalidades" ref={sectionRef} className="py-20 relative">
      <div className="absolute inset-0 grid-overlay-bg pointer-events-none opacity-50" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-primary border border-primary/20 bg-primary/5 rounded-full px-4 py-2 mb-6">
            <Icon name="CpuChipIcon" size={14} />
            Funcionalidades
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tighter text-foreground mb-4">
            Tudo que você precisa para{' '}
            <span className="text-gradient-cyan">automatizar seu estacionamento</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-base leading-relaxed">
            Da cancela ao relatório financeiro — um sistema completo, integrado e sem complicação.
          </p>
        </div>

        {/* BENTO GRID AUDIT:
          5 cards: PlateRecognition(cs-2), QRScan(rs-2), PixPayment, RealTimeLogs, Analytics(cs-3)
          Row 1: [col-1..2: PlateRecognition cs-2] [col-3: QRScan rs-2]
          Row 2: [col-1: PixPayment] [col-2: RealTimeLogs] [col-3: FILLED by QRScan]
          Row 3: [col-1..3: Analytics cs-3]
          Placed 5/5 ✓
        */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Card: PlateRecognition — col-span-2 */}
          {/* [col-1..2: PlateRecognition cs-2 rs-1] */}
          <FeatureCard feature={features[0]} index={0} />

          {/* Card: QRScan — row-span-2 */}
          {/* [col-3: QRScan cs-1 rs-2] */}
          <FeatureCard feature={features[1]} index={1} />

          {/* Card: PixPayment — col-span-1 */}
          {/* [col-1: PixPayment cs-1 rs-1] */}
          <FeatureCard feature={features[2]} index={2} />

          {/* Card: RealTimeLogs — col-span-1 */}
          {/* [col-2: RealTimeLogs cs-1 rs-1] */}
          <FeatureCard feature={features[3]} index={3} />

          {/* Card: Analytics — col-span-3 */}
          {/* [col-1..3: Analytics cs-3 rs-1] */}
          <FeatureCard feature={features[4]} index={4} />
        </div>
      </div>
    </section>
  );
}

function FeatureCard({ feature, index }: { feature: typeof features[0]; index: number }) {
  return (
    <div
      className={`feature-card opacity-100 card-glass rounded-2xl p-7 flex flex-col justify-between border border-border hover:border-primary/30 transition-all duration-500 group cursor-default
        ${feature.colSpan} ${feature.rowSpan}
        ${feature.rowSpan ? 'flex flex-col h-full' : ''}
      `}
      style={{ transitionDelay: `${index * 80}ms` }}
    >
      <div>
        <div className="flex items-start justify-between mb-5">
          <div className="w-11 h-11 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
            <Icon name={feature.icon as 'CameraIcon'} size={22} className="text-primary" />
          </div>
          <div className="text-right">
            <div className="font-mono text-2xl font-bold text-primary glow-cyan-text">
              {feature.stat}
            </div>
            <div className="font-mono text-xs text-muted-foreground uppercase tracking-wider">
              {feature.statLabel}
            </div>
          </div>
        </div>

        <h3 className="text-lg font-bold text-foreground mb-3 tracking-tight">
          {feature.title}
        </h3>
        <p className="text-sm text-muted-foreground leading-relaxed">
          {feature.description}
        </p>

        {feature.detail}
      </div>
    </div>
  );
}