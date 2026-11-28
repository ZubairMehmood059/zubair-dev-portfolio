import React from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import { motion } from 'motion/react';

export const Education: React.FC = () => {
  const { education, isPreviewMode } = usePortfolio();
  const visible = education.filter((e) => isPreviewMode || e.isPublished);

  return (
    <section id="education" className="py-20 md:py-28 border-t border-[var(--border-color)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.4 }} className="max-w-3xl">
          <p className="text-sm font-mono text-[var(--text-muted)]">Education</p>
          <h2 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-tight text-[var(--text-primary)]">Academic background</h2>
        </motion.div>
        <div className="mt-10 space-y-4">
          {visible.map((edu) => (
            <div key={edu.id} className="shiny-card rounded-[12px] bg-[var(--bg-card)] p-6 sm:p-7">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                <div>
                  <h3 className="text-lg font-medium text-[var(--text-primary)]">{edu.institution}</h3>
                  <p className="text-sm text-[var(--text-secondary)] mt-1">{edu.degree}</p>
                </div>
                <div className="text-sm text-[var(--text-muted)] font-mono">{edu.period}</div>
              </div>
              {edu.details && <p className="mt-4 text-sm text-[var(--text-secondary)] leading-relaxed">{edu.details}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};