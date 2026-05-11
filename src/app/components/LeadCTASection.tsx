'use client';
import React, { useState } from 'react';
import Icon from '@/components/ui/AppIcon';

export default function LeadCTASection() {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', company: '', lots: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Backend integration point — connect to CRM/email service here
    setSubmitted(true);
  };

  return (
    <section id="demo" className="py-20 border-t border-border relative overflow-hidden">
      {/* Atmospheric glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-64 blob-primary opacity-40" />
      </div>
      <div className="absolute inset-0 grid-overlay-bg pointer-events-none opacity-20" />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left: Copy */}
          <div className="flex flex-col justify-between h-full">
            <div>
              <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-primary border border-primary/20 bg-primary/5 rounded-full px-4 py-2 mb-8">
                <div className="w-1.5 h-1.5 rounded-full bg-primary status-dot-active" />
                Demonstração Gratuita
              </div>
              <h2 className="text-3xl md:text-5xl font-extrabold tracking-tighter text-foreground mb-6">
                Veja o CloudPark em{' '}
                <span className="text-gradient-cyan">ação no seu estacionamento</span>
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-10 text-base">
                Agende uma demonstração ao vivo com nosso time. Mostramos como o sistema funciona com os dados do seu próprio estacionamento — sem compromisso.
              </p>

              <div className="space-y-5">
                {[
                  { icon: 'CheckCircleIcon', text: 'Demo personalizada de 30 minutos' },
                  { icon: 'CheckCircleIcon', text: 'Análise gratuita do seu fluxo atual' },
                  { icon: 'CheckCircleIcon', text: 'Proposta comercial sem compromisso' },
                  { icon: 'CheckCircleIcon', text: '14 dias de teste grátis após a demo' },
                ].map((item) => (
                  <div key={item.text} className="flex items-center gap-3">
                    <Icon name={item.icon as 'CheckCircleIcon'} size={20} className="text-primary shrink-0" />
                    <span className="text-sm text-muted-foreground">{item.text}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Social proof mini */}
            <div className="mt-12 flex items-center gap-4 p-5 card-glass rounded-xl border border-border">
              <div className="flex -space-x-2">
                {['FG', 'MR', 'CS', 'TP'].map((initials) => (
                  <div key={initials} className="w-9 h-9 rounded-full bg-primary/20 border-2 border-background flex items-center justify-center font-mono text-xs font-bold text-primary">
                    {initials}
                  </div>
                ))}
              </div>
              <div>
                <div className="text-sm font-semibold text-foreground">+340 estacionamentos</div>
                <div className="text-xs text-muted-foreground">já automatizados com CloudPark</div>
              </div>
            </div>
          </div>

          {/* Right: Form */}
          <div className="card-glass rounded-2xl p-8 border border-border">
            {!submitted ? (
              <>
                <h3 className="text-xl font-bold text-foreground mb-2">Solicitar Demonstração</h3>
                <p className="text-sm text-muted-foreground mb-8">Resposta em até 2 horas úteis.</p>

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-mono text-xs uppercase tracking-widest text-muted-foreground mb-2">
                        Nome *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Felipe Gonçalves"
                        className="w-full bg-input border border-border rounded-sm px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block font-mono text-xs uppercase tracking-widest text-muted-foreground mb-2">
                        Empresa *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        placeholder="Estacionamentos Silva"
                        className="w-full bg-input border border-border rounded-sm px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-mono text-xs uppercase tracking-widest text-muted-foreground mb-2">
                      E-mail Corporativo *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="felipe@estacionamentos.com.br"
                      className="w-full bg-input border border-border rounded-sm px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-mono text-xs uppercase tracking-widest text-muted-foreground mb-2">
                        Telefone / WhatsApp
                      </label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="(11) 99999-0000"
                        className="w-full bg-input border border-border rounded-sm px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block font-mono text-xs uppercase tracking-widest text-muted-foreground mb-2">
                        Nº de Vagas
                      </label>
                      <select
                        value={formData.lots}
                        onChange={(e) => setFormData({ ...formData, lots: e.target.value })}
                        className="w-full bg-input border border-border rounded-sm px-4 py-3 text-sm text-foreground focus:outline-none focus:border-primary transition-colors"
                      >
                        <option value="">Selecione</option>
                        <option value="1-50">1 – 50 vagas</option>
                        <option value="51-200">51 – 200 vagas</option>
                        <option value="201-500">201 – 500 vagas</option>
                        <option value="500+">500+ vagas</option>
                      </select>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 bg-primary text-primary-foreground font-bold text-sm tracking-wider uppercase rounded-sm glow-cyan hover:scale-[1.02] transition-all duration-300 flex items-center justify-center gap-3 mt-2"
                  >
                    <Icon name="CalendarDaysIcon" size={18} />
                    Agendar Demonstração Gratuita
                  </button>

                  <p className="text-xs text-muted-foreground text-center font-mono">
                    Sem spam. Seus dados são protegidos pela LGPD.
                  </p>
                </form>
              </>
            ) : (
              <div className="flex flex-col items-center justify-center py-16 text-center gap-6">
                <div className="w-16 h-16 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center glow-cyan">
                  <Icon name="CheckIcon" size={32} className="text-primary" />
                </div>
                <h3 className="text-2xl font-bold text-foreground">Solicitação Recebida!</h3>
                <p className="text-muted-foreground max-w-xs">
                  Nossa equipe entrará em contato em até 2 horas úteis para agendar sua demonstração.
                </p>
                <div className="font-mono text-xs text-primary border border-primary/20 bg-primary/5 rounded-full px-4 py-2">
                  Status: Aguardando Confirmação
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}