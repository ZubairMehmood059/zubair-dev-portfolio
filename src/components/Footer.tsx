import React, { useState } from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import { Github, Linkedin, Mail, ArrowUp, Shield } from 'lucide-react';
import { LegalModal } from './LegalModal';

interface FooterProps {
  onOpenAdmin: () => void;
  onOpenNotFound?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenAdmin, onOpenNotFound }) => {
  const { hero, isAdminLoggedIn } = usePortfolio();
  const [legalModalOpen, setLegalModalOpen] = useState(false);
  const [legalTab, setLegalTab] = useState<'privacy' | 'terms' | 'cookies'>('privacy');

  const openLegal = (tab: 'privacy' | 'terms' | 'cookies') => {
    setLegalTab(tab);
    setLegalModalOpen(true);
  };

  const year = new Date().getFullYear();

  return (
    <>
      <footer className="relative border-t border-[rgba(212,176,122,0.15)] pt-12 pb-8 shiny-surface overflow-hidden">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[rgba(212,176,122,0.35)] to-transparent pointer-events-none" aria-hidden="true" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-6 items-start">
            <div className="md:col-span-5">
              <div className="flex items-center gap-3">
                <span className="relative w-11 h-11 rounded-xl overflow-hidden shrink-0 border border-[rgba(212,176,122,0.35)] bg-[var(--bg-card)] shadow-[0_0_0_1px_rgba(212,176,122,0.12),0_4px_16px_rgba(212,176,122,0.08)]">
                  <img
                    src="/images/navbar-logo.jpg"
                    alt="Zubair Mehmood logo"
                    className="w-full h-full object-cover"
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="absolute inset-0 rounded-xl ring-1 ring-inset ring-white/5 pointer-events-none" />
                </span>
                <div>
                  <div className="text-sm font-semibold text-[var(--text-primary)]">{hero.name}</div>
                  <div className="text-[11px] font-mono tracking-[0.08em] uppercase text-[var(--text-muted)] mt-0.5">Full Stack & AI Engineer</div>
                </div>
              </div>
              <p className="mt-4 text-sm text-[var(--text-secondary)] leading-relaxed max-w-sm">
                Building clean web applications, Python backends, and practical AI-driven products.
              </p>
            </div>

            <div className="md:col-span-4">
              <div className="text-xs font-mono uppercase tracking-[0.12em] text-[var(--text-muted)]">Navigate</div>
              <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm">
                {['About', 'Skills', 'Projects', 'Education', 'Contact'].map((item) => (
                  <button
                    key={item}
                    onClick={() => {
                      const el = document.getElementById(item.toLowerCase());
                      if (!el) return;
                      const top = el.getBoundingClientRect().top + window.pageYOffset - 88;
                      window.scrollTo({ top, behavior: 'smooth' });
                    }}
                    className="text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors"
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            <div className="md:col-span-3 md:flex md:flex-col md:items-end">
              <div className="text-xs font-mono uppercase tracking-[0.12em] text-[var(--text-muted)]">Connect</div>
              <div className="mt-3 flex items-center gap-2">
                <a href={hero.socials.github} target="_blank" rel="noreferrer noopener" className="shiny-surface p-2.5 rounded-lg border border-[var(--border-color)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors" aria-label="GitHub"><Github className="w-4 h-4" /></a>
                <a href={hero.socials.linkedin} target="_blank" rel="noreferrer noopener" className="shiny-surface p-2.5 rounded-lg border border-[var(--border-color)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors" aria-label="LinkedIn"><Linkedin className="w-4 h-4" /></a>
                <a href={`mailto:${hero.socials.email}`} className="shiny-surface p-2.5 rounded-lg border border-[var(--border-color)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors" aria-label="Email"><Mail className="w-4 h-4" /></a>
                <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="shiny-surface p-2.5 rounded-lg border border-[var(--border-color)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors" aria-label="Scroll to top"><ArrowUp className="w-4 h-4" /></button>
              </div>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-[var(--border-color)] flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-sm text-[var(--text-muted)]">
            <div>© {year} {hero.name}. All rights reserved.</div>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <button onClick={() => openLegal('privacy')} className="hover:text-[var(--accent-primary)] transition-colors">Privacy</button>
              <button onClick={() => openLegal('terms')} className="hover:text-[var(--accent-primary)] transition-colors">Terms</button>
              <a href="/sitemap.xml" target="_blank" rel="noreferrer noopener" className="hover:text-[var(--accent-primary)] transition-colors">Sitemap</a>
              {onOpenNotFound && <button onClick={onOpenNotFound} className="hover:text-[var(--accent-primary)] transition-colors">404</button>}
              <button onClick={onOpenAdmin} className="inline-flex items-center gap-1.5 hover:text-[var(--accent-primary)] transition-colors">
                <Shield className="w-3.5 h-3.5" />
                {isAdminLoggedIn ? 'Admin CMS' : 'Admin'}
              </button>
            </div>
          </div>
        </div>
      </footer>
      <LegalModal isOpen={legalModalOpen} initialTab={legalTab} onClose={() => setLegalModalOpen(false)} />
    </>
  );
};
