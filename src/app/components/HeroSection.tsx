'use client';
import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';

const vehicleLogs = [
  { plate: 'ABC-1234', type: 'Entrada', time: '17:41:02', status: 'ok' },
  { plate: 'XYZ-5678', type: 'Saída', time: '17:40:55', status: 'ok' },
  { plate: 'DEF-9012', type: 'Entrada', time: '17:40:41', status: 'pix' },
  { plate: 'GHI-3456', type: 'Saída', time: '17:40:30', status: 'ok' },
  { plate: 'JKL-7890', type: 'Entrada', time: '17:40:18', status: 'ok' },
];

export default function HeroSection() {
  const tagRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = tagRef?.current;
    if (!el) return;
    el.style.animation = 'animationIn 0.8s ease-out 0.3s both';
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col justify-center pt-16 overflow-hidden">
      {/* Grid background */}
      <div className="absolute inset-0 grid-overlay-bg pointer-events-none" />
      {/* Atmospheric blobs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 blob-primary pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 blob-secondary pointer-events-none" />
      {/* Vertical grid lines (desktop) */}
      <div className="absolute inset-0 pointer-events-none flex justify-center">
        <div className="w-full max-w-7xl flex justify-between px-4">
          {[0,1,2,3]?.map((i) => (
            <div key={i} className="w-px h-full bg-primary/5" />
          ))}
        </div>
      </div>
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-16 lg:py-24">
        <div className="flex flex-col items-center text-center mb-12">

          {/* Tag */}
          <div
            ref={tagRef}
            className="relative mb-8 hero-tag-beam overflow-hidden rounded-full border border-primary/20 bg-primary/5 backdrop-blur-sm px-5 py-2 flex items-center gap-3"
          >
            <div className="w-2 h-2 rounded-full bg-primary status-dot-active" />
            <span className="font-mono text-xs uppercase tracking-widest text-primary">
              Sistema Online — 99,9% de Uptime
            </span>
          </div>

          {/* Headline */}
          <h1
            className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tighter leading-tight mb-6 max-w-5xl"
            style={{ animation: 'animationIn 0.8s ease-out 0.1s both' }}
          >
            <span className="text-gradient-white block">Gestão Inteligente</span>
            <span className="text-gradient-cyan block">de Estacionamentos</span>
          </h1>

          {/* Subheadline */}
          <p
            className="text-base md:text-lg text-muted-foreground max-w-2xl leading-relaxed mb-10"
            style={{ animation: 'animationIn 0.8s ease-out 0.25s both' }}
          >
            Automatize o controle de acesso com reconhecimento de placa, QR Code e pagamento via Pix.
            Monitore entradas, saídas e receita em tempo real — de qualquer dispositivo.
          </p>

          {/* CTAs */}
          <div
            className="flex flex-col sm:flex-row gap-4 mb-16"
            style={{ animation: 'animationIn 0.8s ease-out 0.4s both' }}
          >
            <Link
              href="#demo"
              className="group relative px-8 py-4 bg-primary text-primary-foreground font-bold text-sm tracking-wider uppercase rounded-sm overflow-hidden glow-cyan transition-all duration-300 hover:scale-105 flex items-center gap-3 justify-center"
            >
              <span className="relative z-10">Solicitar Demonstração</span>
              <Icon name="ArrowRightIcon" size={18} className="relative z-10 group-hover:translate-x-1 transition-transform" />
              <div className="absolute inset-0 bg-white/10 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
            </Link>
            <Link
              href="#funcionalidades"
              className="px-8 py-4 border border-border text-foreground font-semibold text-sm tracking-wider uppercase rounded-sm hover:border-primary/40 hover:bg-primary/5 transition-all duration-300 flex items-center gap-3 justify-center"
            >
              <Icon name="PlayCircleIcon" size={18} />
              Ver Funcionalidades
            </Link>
          </div>

          {/* Stats row */}
          <div
            className="flex flex-wrap justify-center gap-8 md:gap-16 mb-16"
            style={{ animation: 'animationIn 0.8s ease-out 0.55s both' }}
          >
            {[
              { value: '2.4M+', label: 'Veículos Processados' },
              { value: '340+', label: 'Estacionamentos Ativos' },
              { value: '99.9%', label: 'Uptime Garantido' },
            ]?.map((stat) => (
              <div key={stat?.label} className="text-center">
                <div className="font-mono text-2xl md:text-3xl font-bold text-primary glow-cyan-text">
                  {stat?.value}
                </div>
                <div className="text-xs text-muted-foreground uppercase tracking-widest mt-1">
                  {stat?.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Dashboard Card */}
        <div
          className="relative max-w-4xl mx-auto"
          style={{ animation: 'animationIn 0.8s ease-out 0.65s both' }}
        >
          {/* Glow backdrop */}
          <div className="absolute -inset-4 bg-primary/5 rounded-2xl blur-3xl pointer-events-none" />

          <div className="relative card-glass rounded-xl overflow-hidden border border-cyan-glow">
            {/* Dashboard header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-border">
              <div className="flex items-center gap-3">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500/60" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
                  <div className="w-3 h-3 rounded-full bg-green-500/60" />
                </div>
                <span className="font-mono text-xs text-muted-foreground uppercase tracking-widest">
                  cloudpark.io/dashboard
                </span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-primary status-dot-active" />
                <span className="font-mono text-xs text-primary">LIVE</span>
              </div>
            </div>

            {/* Dashboard body */}
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                {[
                  { label: 'Vagas Ocupadas', value: '47/80', pct: '59%', color: 'text-primary' },
                  { label: 'Receita Hoje', value: 'R$ 1.284', pct: '+12%', color: 'text-green-400' },
                  { label: 'Tempo Médio', value: '1h 23min', pct: 'normal', color: 'text-yellow-400' },
                ]?.map((metric) => (
                  <div key={metric?.label} className="bg-secondary/50 rounded-lg p-4 border border-border">
                    <div className="text-xs text-muted-foreground uppercase tracking-widest mb-2 font-mono">
                      {metric?.label}
                    </div>
                    <div className={`font-mono text-xl font-bold ${metric?.color}`}>
                      {metric?.value}
                    </div>
                    <div className="text-xs text-muted-foreground font-mono mt-1">
                      {metric?.pct}
                    </div>
                  </div>
                ))}
              </div>

              {/* Vehicle log table */}
              <div className="rounded-lg border border-border overflow-hidden">
                <div className="flex items-center justify-between px-4 py-3 bg-secondary/30 border-b border-border">
                  <span className="font-mono text-xs text-muted-foreground uppercase tracking-widest">
                    Log de Veículos — Tempo Real
                  </span>
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary status-dot-active" />
                    <span className="font-mono text-xs text-primary">AO VIVO</span>
                  </div>
                </div>
                <div className="divide-y divide-border">
                  {vehicleLogs?.map((log, i) => (
                    <div
                      key={i}
                      className="flex items-center justify-between px-4 py-3 hover:bg-primary/5 transition-colors"
                      style={{ animationDelay: `${i * 80}ms` }}
                    >
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-xs font-bold text-foreground tracking-wider bg-secondary/60 px-2 py-1 rounded">
                          {log?.plate}
                        </span>
                        <span className={`font-mono text-xs px-2 py-0.5 rounded-full border ${
                          log?.type === 'Entrada' ?'text-green-400 border-green-400/30 bg-green-400/10' :'text-red-400 border-red-400/30 bg-red-400/10'
                        }`}>
                          {log?.type}
                        </span>
                        {log?.status === 'pix' && (
                          <span className="font-mono text-xs text-primary border border-primary/30 bg-primary/10 px-2 py-0.5 rounded-full">
                            Pix
                          </span>
                        )}
                      </div>
                      <span className="font-mono text-xs text-muted-foreground">
                        {log?.time}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Floating stat cards */}
          <div className="absolute -left-6 top-1/3 card-glass-cyan rounded-xl p-4 hidden lg:flex flex-col gap-1 animate-float shadow-xl min-w-[140px]">
            <div className="font-mono text-xs text-muted-foreground uppercase tracking-widest">QR Scans</div>
            <div className="font-mono text-xl font-bold text-primary">1.847</div>
            <div className="font-mono text-xs text-green-400">↑ hoje</div>
          </div>

          <div className="absolute -right-6 top-1/4 card-glass-cyan rounded-xl p-4 hidden lg:flex flex-col gap-1 animate-float-delayed shadow-xl min-w-[140px]">
            <div className="font-mono text-xs text-muted-foreground uppercase tracking-widest">Pix Recebidos</div>
            <div className="font-mono text-xl font-bold text-primary">R$ 4.290</div>
            <div className="font-mono text-xs text-green-400">↑ semana</div>
          </div>
        </div>
      </div>
    </section>
  );
}