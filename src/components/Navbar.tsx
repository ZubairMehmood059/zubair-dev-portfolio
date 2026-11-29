import React, { useState, useEffect, useRef } from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import { Menu, X, Download, Shield, ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { ShinyButton } from './ui/shiny-button';

interface NavbarProps {
  onOpenAdmin: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenAdmin }) => {
  const { activeSection, setActiveSection, setIsResumeModalOpen, isAdminLoggedIn, isPreviewMode, togglePreviewMode } = usePortfolio();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
      const sections = ['home', 'about', 'skills', 'projects', 'education', 'certifications', 'faq', 'contact'];
      const scrollPos = window.scrollY + 140;
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(id);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [setActiveSection]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 1024) setMobileMenuOpen(false);
    };
    const onPointerDown = (e: MouseEvent | TouchEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('touchstart', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('touchstart', onPointerDown);
    };
  }, [mobileMenuOpen]);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'education', label: 'Education' },
    { id: 'certifications', label: 'Certifications' },
    { id: 'faq', label: 'FAQ' },
    { id: 'contact', label: 'Contact' },
  ];

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    setActiveSection(id);
    setMobileMenuOpen(false);
    if (!el) return;

    const offset = 88;
    const scroll = () => {
      const top = el.getBoundingClientRect().top + window.pageYOffset - offset;
      window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
    };

    // Let the mobile menu close/layout settle before scrolling.
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(scroll);
    });
  };

  return (
    <>
      {isPreviewMode && (
        <div className="fixed top-0 inset-x-0 z-50 bg-[var(--bg-elevated)] text-[var(--text-primary)] px-4 py-2 text-xs flex items-center justify-between border-b border-[var(--border-color)]">
          <span>Preview mode: viewing unpublished draft changes</span>
          <button onClick={togglePreviewMode} className="px-2 py-1 rounded-md border border-[var(--border-color)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]">Exit preview</button>
        </div>
      )}

      <header
        ref={headerRef}
        className={`fixed left-0 right-0 z-40 transition-all duration-300 ${isPreviewMode ? 'top-9' : 'top-0'} ${isScrolled ? 'bg-[var(--bg-primary)]/95 border-b border-[rgba(212,176,122,0.18)] shadow-[0_4px_24px_rgba(212,176,122,0.04)]' : 'bg-transparent border-b border-transparent hover:bg-[var(--bg-primary)]/40'}`}
        style={{ backdropFilter: isScrolled ? 'blur(10px)' : undefined }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <button onClick={() => scrollTo('home')} className="flex items-center gap-3 text-left group" aria-label="Go to home">
            <span className="relative w-12 h-12 sm:w-14 sm:h-14 rounded-xl overflow-hidden shrink-0 border border-[rgba(212,176,122,0.35)] bg-[var(--bg-card)] shadow-[0_0_0_1px_rgba(212,176,122,0.12),0_4px_16px_rgba(212,176,122,0.08)] group-hover:border-[rgba(212,176,122,0.55)] transition-all duration-300">
              <img
                src="/images/navbar-logo.jpg"
                alt="Zubair Mehmood logo"
                className="w-full h-full object-cover"
                loading="eager"
                decoding="async"
              />
              <span className="absolute inset-0 rounded-xl ring-1 ring-inset ring-white/5 pointer-events-none" />
            </span>
            <div className="leading-none min-w-0">
              <div className="text-sm sm:text-[15px] font-semibold tracking-tight text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors">Zubair Mehmood</div>
              <div className="text-[10px] sm:text-[11px] font-mono tracking-[0.08em] uppercase text-[var(--text-muted)] mt-1">Full Stack & AI Engineer</div>
            </div>
          </button>

          <nav className="hidden lg:flex items-center gap-1 rounded-full border border-[var(--border-color)] bg-[var(--bg-secondary)]/70 backdrop-blur-sm px-2 py-1.5" aria-label="Primary">
            {navLinks.map((link) => {
              const active = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => scrollTo(link.id)}
                  className={`relative px-3 py-2 text-[13px] rounded-full transition-colors duration-200 ${active ? 'text-[var(--accent-primary)]' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'}`}
                >
                  {active && (
                    <>
                      <motion.div
                        layoutId="tubelight"
                        className="absolute inset-0 rounded-full bg-[rgba(212,176,122,0.1)] border border-[rgba(212,176,122,0.18)]"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                      <motion.div
                        layoutId="tubelight-glow"
                        className="absolute -top-1 left-1/2 -translate-x-1/2 w-8 h-1 rounded-full bg-[var(--accent-primary)]"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      >
                        <div className="absolute -top-2 -left-2 w-12 h-4 bg-[rgba(212,176,122,0.35)] blur-md rounded-full" />
                        <div className="absolute -top-1 -left-1 w-10 h-2 bg-[rgba(212,176,122,0.25)] blur-sm rounded-full" />
                      </motion.div>
                    </>
                  )}
                  <span className="relative z-10">{link.label}</span>
                </button>
              );
            })}
          </nav>

          <div className="hidden lg:flex items-center gap-2">
            <ShinyButton size="sm" onClick={() => setIsResumeModalOpen(true)} className="inline-flex items-center gap-2">
              <Download className="w-3.5 h-3.5" /> Resume
            </ShinyButton>
            <ShinyButton size="sm" onClick={() => scrollTo('contact')} className="inline-flex items-center gap-2">
              Contact <ArrowUpRight className="w-3.5 h-3.5" />
            </ShinyButton>
            <button onClick={onOpenAdmin} className="p-2 rounded-md border border-[var(--border-color)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors" title={isAdminLoggedIn ? 'Open Admin CMS' : 'Admin login'} aria-label="Admin">
              <Shield className="w-4 h-4" />
            </button>
          </div>

          <div className="flex lg:hidden items-center gap-2">
            <button onClick={() => setIsResumeModalOpen(true)} className="p-2 rounded-md border border-[var(--border-color)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors" aria-label="Resume"><Download className="w-4 h-4" /></button>
            <button
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="p-2 rounded-md border border-[var(--border-color)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              id="mobile-nav"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="lg:hidden border-t border-[rgba(212,176,122,0.18)] bg-[var(--bg-primary)]/98 backdrop-blur-md overflow-hidden shiny-surface"
            >
              <div className="px-4 py-4 grid grid-cols-2 gap-2">
                {navLinks.map((link) => {
                  const active = activeSection === link.id;
                  return (
                    <button key={link.id} onClick={() => scrollTo(link.id)} className={`relative px-3 py-2 text-left text-sm rounded-md transition-colors ${active ? 'text-[var(--accent-primary)] bg-[rgba(212,176,122,0.08)]' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'}`}>
                      {active && <span className="absolute top-0 left-3 right-3 h-0.5 rounded-full bg-[var(--accent-primary)] shadow-[0_0_10px_rgba(212,176,122,0.55)]" />}
                      <span className="relative z-10">{link.label}</span>
                    </button>
                  );
                })}
              </div>
              <div className="px-4 pb-4 flex gap-2">
                <ShinyButton size="sm" onClick={() => { setMobileMenuOpen(false); scrollTo('contact'); }} className="flex-1 justify-center">Contact</ShinyButton>
                <ShinyButton size="sm" onClick={() => { setMobileMenuOpen(false); onOpenAdmin(); }} className="justify-center">Admin</ShinyButton>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
};