import React from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import { motion } from 'motion/react';

export const About: React.FC = () => {
  const { about } = usePortfolio();

  return (
    <section id="about" className="py-20 md:py-28 border-t border-[var(--border-color)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.4 }} className="max-w-3xl">
          <p className="text-sm font-mono text-[var(--text-muted)]">About</p>
          <h2 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-tight text-[var(--text-primary)]">Background and approach</h2>
          <p className="mt-4 text-base text-[var(--text-secondary)] leading-relaxed">
            I’m a software engineering student at SSUET in Karachi, building web applications, Python backends, and practical AI features through coursework, freelance work, and personal projects.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.4 }} className="lg:col-span-7 space-y-8">
            <div className="shiny-card rounded-[12px] bg-[var(--bg-card)] p-6 sm:p-8">
              <h3 className="text-base font-medium text-[var(--text-primary)]">Biography</h3>
              <div className="mt-4 space-y-4">
                {about.biography.map((paragraph, idx) => (
                  <p key={idx} className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="shiny-card rounded-[12px] bg-[var(--bg-card)] p-6 sm:p-8">
              <h3 className="text-base font-medium text-[var(--text-primary)]">{about.engineeringPhilosophy.title}</h3>
              <p className="mt-3 text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">{about.engineeringPhilosophy.description}</p>
              <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {about.engineeringPhilosophy.coreValues.map((val, idx) => (
                  <li key={idx} className="text-sm text-[var(--text-secondary)] border border-[var(--border-color)] rounded-[8px] px-3 py-2 bg-[var(--bg-secondary)]">{val}</li>
                ))}
              </ul>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.4, delay: 0.05 }} className="lg:col-span-5 space-y-8">
            <div className="shiny-card rounded-[12px] bg-[var(--bg-card)] p-6 sm:p-7">
              <h3 className="text-sm font-mono text-[var(--text-muted)]">Details</h3>
              <dl className="mt-4 space-y-4">
                <div className="flex justify-between gap-4 py-3 border-b border-[var(--border-color)]"><dt className="text-sm text-[var(--text-muted)]">Location</dt><dd className="text-sm text-[var(--text-primary)] text-right">{about.location}</dd></div>
                <div className="flex justify-between gap-4 py-3 border-b border-[var(--border-color)]"><dt className="text-sm text-[var(--text-muted)]">Institution</dt><dd className="text-sm text-[var(--text-primary)] text-right">{about.institution}</dd></div>
                <div className="flex justify-between gap-4 py-3 border-b border-[var(--border-color)]"><dt className="text-sm text-[var(--text-muted)]">Degree</dt><dd className="text-sm text-[var(--text-primary)] text-right">{about.degree}</dd></div>
                <div className="flex justify-between gap-4 py-3 border-b border-[var(--border-color)]"><dt className="text-sm text-[var(--text-muted)]">Semester</dt><dd className="text-sm text-[var(--text-primary)] text-right">{about.semester}</dd></div>
                <div className="flex justify-between gap-4 py-3"><dt className="text-sm text-[var(--text-muted)]">Experience</dt><dd className="text-sm text-[var(--text-primary)] text-right">{about.experienceYears}</dd></div>
              </dl>
            </div>

            <div className="shiny-card rounded-[12px] bg-[var(--bg-card)] p-6 sm:p-7">
              <h3 className="text-sm font-mono text-[var(--text-muted)]">Currently learning</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {about.learningFocus.map((item, idx) => (
                  <span key={idx} className="px-3 py-1.5 rounded-md border border-[var(--border-color)] bg-[var(--bg-secondary)] text-xs text-[var(--text-secondary)]">{item}</span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};