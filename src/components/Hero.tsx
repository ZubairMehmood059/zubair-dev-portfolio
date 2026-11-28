import React, { useState } from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import { ArrowRight, Download, Mail, Github, Linkedin, Copy, Check, MapPin } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { ParticleField } from './ui/particle-field';
import { ShinyButton } from './ui/shiny-button';

export const Hero: React.FC = () => {
  const { hero, setIsResumeModalOpen, showToast } = usePortfolio();
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState<'profile' | 'stack'>('profile');
  const reduceMotion = useReducedMotion();

  const codeTabs = {
    profile: {
      label: 'profile.ts',
      code: `export const engineer = {
  name: "Zubair Mehmood",
  role: "Full-stack developer",
  education: "BS Software Engineering, SSUET",
  semester: "5th semester",
  location: "Karachi, Pakistan",
  focus: ["Web applications", "Python backends", "Applied AI"]
};`,
    },
    stack: {
      label: 'stack.json',
      code: `{
  "frontend": ["React", "Next.js", "TypeScript", "Tailwind"],
  "backend": ["Python", "Flask", "Node.js", "REST APIs"],
  "data": ["PostgreSQL", "MongoDB", "Firebase"],
  "tools": ["Git", "Vite", "Docker basics"]
}`,
    },
  };

  const handleCopy = async () => {
    await navigator.clipboard.writeText(codeTabs[activeTab].code);
    setCopied(true);
    showToast(`Copied ${codeTabs[activeTab].label}`);
    setTimeout(() => setCopied(false), 1800);
  };

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const offset = 88;
    const top = el.getBoundingClientRect().top + window.pageYOffset - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
      <div className="absolute inset-0 z-0 pointer-events-none" aria-hidden="true">
        <motion.div
          className="absolute -top-24 right-[-10%] w-[38rem] h-[38rem] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(212,176,122,0.13) 0%, rgba(212,176,122,0.04) 35%, transparent 70%)' }}
          animate={reduceMotion ? undefined : { x: [0, -24, 0], y: [0, 18, 0], scale: [1, 1.04, 1] }}
          transition={reduceMotion ? undefined : { duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute top-[35%] -left-32 w-[28rem] h-[28rem] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(168,137,92,0.1) 0%, rgba(168,137,92,0.03) 40%, transparent 72%)' }}
          animate={reduceMotion ? undefined : { x: [0, 18, 0], y: [0, -20, 0], scale: [1, 1.06, 1] }}
          transition={reduceMotion ? undefined : { duration: 18, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
        />
        <motion.div
          className="absolute bottom-[-10%] left-[30%] w-[32rem] h-[20rem] rounded-full"
          style={{ background: 'radial-gradient(ellipse at center, rgba(212,176,122,0.07) 0%, transparent 70%)' }}
          animate={reduceMotion ? undefined : { opacity: [0.6, 1, 0.6], scale: [1, 1.03, 1] }}
          transition={reduceMotion ? undefined : { duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
        />
      </div>
      <ParticleField
        className="absolute inset-0 z-0 pointer-events-none opacity-70"
        particleColor="rgba(212, 176, 122, 0.5)"
        lineColor="rgba(212, 176, 122,"
        density={13000}
        maxParticles={78}
      />
      <div className="absolute inset-x-0 bottom-0 h-32 z-0 pointer-events-none bg-gradient-to-t from-[var(--bg-primary)] to-transparent" aria-hidden="true" />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-[var(--text-secondary)]">
              <span className="inline-flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
                {hero.availabilityStatus}
              </span>
              <span className="text-[var(--text-muted)]">Karachi, Pakistan</span>
              <span className="text-[var(--text-muted)]">SSUET, BS Software Engineering</span>
            </div>

            <p className="mt-8 text-sm font-mono text-[var(--text-secondary)]">Full-stack developer and AI/ML engineer in progress</p>

            <h1 className="mt-4 text-4xl sm:text-6xl lg:text-7xl font-semibold tracking-tight text-[var(--text-primary)] leading-[1.02]">
              {hero.name}
            </h1>

            <p className="mt-6 max-w-2xl text-lg sm:text-xl text-[var(--text-secondary)] leading-relaxed">
              {hero.headline}
            </p>

            <p className="mt-4 max-w-2xl text-base text-[var(--text-muted)] leading-relaxed">
              {hero.supportingBio}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <ShinyButton onClick={() => scrollTo('projects')} className="inline-flex items-center gap-2">
                View projects
                <ArrowRight className="w-4 h-4" />
              </ShinyButton>
              <ShinyButton onClick={() => setIsResumeModalOpen(true)} className="inline-flex items-center gap-2">
                <Download className="w-4 h-4" />
                Resume
              </ShinyButton>
              <ShinyButton onClick={() => scrollTo('contact')} className="inline-flex items-center gap-2">
                <Mail className="w-4 h-4" />
                Contact
              </ShinyButton>
            </div>

            <dl className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-6 border-t border-[var(--border-color)] pt-8">
              <div>
                <dt className="text-xs font-mono text-[var(--text-muted)]">Experience</dt>
                <dd className="mt-1 text-sm text-[var(--text-primary)]">2+ years building projects</dd>
              </div>
              <div>
                <dt className="text-xs font-mono text-[var(--text-muted)]">Degree</dt>
                <dd className="mt-1 text-sm text-[var(--text-primary)]">BS Software Engineering</dd>
              </div>
              <div>
                <dt className="text-xs font-mono text-[var(--text-muted)]">Semester</dt>
                <dd className="mt-1 text-sm text-[var(--text-primary)]">5th semester, SSUET</dd>
              </div>
              <div>
                <dt className="text-xs font-mono text-[var(--text-muted)]">Focus</dt>
                <dd className="mt-1 text-sm text-[var(--text-primary)]">Full-stack and applied AI</dd>
              </div>
            </dl>

            <div className="mt-8 flex items-center gap-3 text-[var(--text-secondary)]">
              <a href={hero.socials.github} target="_blank" rel="noreferrer noopener" className="p-2 rounded-md border border-[var(--border-color)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] transition-colors" aria-label="GitHub profile">
                <Github className="w-4 h-4" />
              </a>
              <a href={hero.socials.linkedin} target="_blank" rel="noreferrer noopener" className="p-2 rounded-md border border-[var(--border-color)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] transition-colors" aria-label="LinkedIn profile">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href={`mailto:${hero.socials.email}`} className="p-2 rounded-md border border-[var(--border-color)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] transition-colors" aria-label="Email">
                <Mail className="w-4 h-4" />
              </a>
              <span className="text-sm text-[var(--text-muted)] ml-1 hidden sm:inline">{hero.socials.email}</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="shiny-card rounded-[12px] bg-[var(--bg-card)] overflow-hidden">
              <div className="aspect-[4/4.5] bg-[var(--bg-secondary)] overflow-hidden">
                <img
                  src={hero.avatarUrl}
                  alt={`${hero.name} portrait`}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="px-4 py-3 border-t border-[var(--border-color)] flex items-center justify-between gap-3">
                <div>
                  <div className="text-sm font-medium text-[var(--text-primary)]">{hero.name}</div>
                  <div className="text-xs text-[var(--text-muted)] flex items-center gap-1 mt-0.5"><MapPin className="w-3 h-3" /> Karachi, Pakistan</div>
                </div>
                <div className="text-xs font-mono text-[var(--text-secondary)]">BS SE, SSUET</div>
              </div>
            </div>

            <div className="mt-4 shiny-card rounded-[12px] bg-[var(--bg-card)] overflow-hidden">
              <div className="flex items-center justify-between px-4 py-3 border-b border-[var(--border-color)]">
                <div className="flex items-center gap-2">
                  {(Object.keys(codeTabs) as Array<keyof typeof codeTabs>).map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`px-2.5 py-1.5 rounded-md text-xs font-mono transition-colors ${activeTab === tab ? 'bg-[var(--bg-elevated)] text-[var(--text-primary)]' : 'text-[var(--text-muted)] hover:text-[var(--text-secondary)]'}`}
                    >
                      {codeTabs[tab].label}
                    </button>
                  ))}
                </div>
                <button onClick={handleCopy} className="inline-flex items-center gap-1.5 text-xs text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors" aria-label="Copy code">
                  {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  {copied ? 'Copied' : 'Copy'}
                </button>
              </div>
              <pre className="p-4 text-[12px] leading-6 text-[var(--text-secondary)] overflow-x-auto min-h-[220px]"><code>{codeTabs[activeTab].code}</code></pre>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};