import React from 'react';
import Link from 'next/link';
import AppLogo from '@/components/ui/AppLogo';

export default function Footer() {
  const year = 2026;

  return (
    <footer className="border-t border-border bg-background pt-12 pb-8 relative z-10">
      <div className="max-w-7xl mx-auto px-6">
        {/* Row 1 */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 mb-8">
          <div className="flex items-center gap-3">
            <AppLogo size={28} />
            <span className="font-sans font-bold text-base text-foreground tracking-tight">
              Cloud<span className="text-primary">Park</span>
            </span>
          </div>

          <div className="flex flex-wrap gap-x-8 gap-y-3 text-sm font-medium text-muted-foreground">
            <Link href="#funcionalidades" className="hover:text-foreground transition-colors min-h-[44px] flex items-center">
              Funcionalidades
            </Link>
            <Link href="#como-funciona" className="hover:text-foreground transition-colors min-h-[44px] flex items-center">
              Como Funciona
            </Link>
            <Link href="#planos" className="hover:text-foreground transition-colors min-h-[44px] flex items-center">
              Planos
            </Link>
            <Link href="#demo" className="hover:text-foreground transition-colors min-h-[44px] flex items-center">
              Demo
            </Link>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-muted-foreground hover:text-primary transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z"/>
                <circle cx="4" cy="4" r="2"/>
              </svg>
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="text-muted-foreground hover:text-primary transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                <circle cx="12" cy="12" r="4"/>
                <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor"/>
              </svg>
            </a>
          </div>
        </div>

        {/* Row 2 */}
        <div className="border-t border-border pt-6 flex flex-col md:flex-row justify-between items-center gap-3 text-xs font-mono text-muted-foreground">
          <p>© {year} Lucas Porto — Todos os direitos reservados</p>
          <div className="flex items-center gap-6">
            <Link href="#" className="hover:text-foreground transition-colors">Privacidade</Link>
            <Link href="#" className="hover:text-foreground transition-colors">Termos</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}