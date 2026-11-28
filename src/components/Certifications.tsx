import React from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import { ExternalLink } from 'lucide-react';
import { motion } from 'motion/react';

export const Certifications: React.FC = () => {
  const { certifications, isPreviewMode } = usePortfolio();
  const visible = certifications.filter((c) => isPreviewMode || c.isPublished);

  return (
    <section id="certifications" className="py-20 md:py-28 border-t border-[var(--border-color)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.4 }} className="max-w-3xl">
          <p className="text-sm font-mono text-[var(--text-muted)]">Certifications</p>
          <h2 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-tight text-[var(--text-primary)]">Credentials and training</h2>
        </motion.div>
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-4">
          {visible.map((cert) => (
            <div key={cert.id} className="shiny-card rounded-[12px] bg-[var(--bg-card)] p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-base font-medium text-[var(--text-primary)]">{cert.title}</h3>
                  <p className="text-sm text-[var(--text-secondary)] mt-1">{cert.issuer}</p>
                  <p className="text-xs font-mono text-[var(--text-muted)] mt-2">{cert.year}</p>
                </div>
                {cert.credentialUrl && (
                  <a href={cert.credentialUrl} target="_blank" rel="noreferrer noopener" className="p-2 rounded-md border border-[var(--border-color)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors" aria-label={`Open credential for ${cert.title}`}>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};