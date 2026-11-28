import React from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import { X, Download, Mail, Phone, MapPin, ExternalLink } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useModalBehavior } from '../hooks/useModalBehavior';

export const ResumeModal: React.FC = () => {
  const {
    isResumeModalOpen,
    setIsResumeModalOpen,
    hero,
    about,
    experience,
    education,
    skills,
    certifications,
    projects,
    recordCvDownload,
    showToast,
    triggerConfetti,
    isPreviewMode,
  } = usePortfolio();

  const onClose = () => setIsResumeModalOpen(false);
  useModalBehavior(isResumeModalOpen, onClose);
  if (!isResumeModalOpen) return null;

  const handleDownload = () => {
    recordCvDownload();
    triggerConfetti();
    showToast('Resume downloaded successfully!');
    window.print();
  };

  const skillGroups = skills
    .filter((s) => isPreviewMode || s.isPublished !== false)
    .reduce<Record<string, string[]>>((acc, skill) => {
      const key = skill.category || 'Other';
      acc[key] = acc[key] || [];
      acc[key].push(skill.name);
      return acc;
    }, {});

  const publishedProjects = projects.filter((p) => isPreviewMode || p.isPublished);
  const publishedEducation = education.filter((e) => isPreviewMode || e.isPublished !== false);
  const publishedExperience = experience.filter((e) => isPreviewMode || e.isPublished !== false);
  const publishedCertifications = certifications.filter((c) => isPreviewMode || c.isPublished !== false);

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/60 print:bg-white print:p-0 print:static" role="dialog" aria-modal="true" aria-label="Resume" onClick={onClose}>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ duration: 0.2 }}
          className="relative w-full max-w-4xl bg-[var(--bg-primary)] shiny-card rounded-[12px] overflow-hidden my-6 max-h-[90vh] flex flex-col print:max-h-none print:my-0 print:border-0 print:rounded-none print:shadow-none print:bg-white print:text-black"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center justify-between px-5 sm:px-6 py-4 border-b border-[var(--border-color)] bg-[var(--bg-primary)] print:hidden">
            <div>
              <div className="text-sm font-medium text-[var(--text-primary)]">Resume</div>
              <div className="text-xs text-[var(--text-muted)] mt-0.5">{hero.name} · {hero.title}</div>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={handleDownload}
                className="inline-flex items-center gap-2 px-3 py-2 rounded-md bg-[var(--accent-primary)] text-[var(--accent-text-contrast)] text-sm font-medium hover:brightness-95 transition-colors"
              >
                <Download className="w-4 h-4" />
                Download / Print
              </button>
              <button
                onClick={onClose}
                className="p-2 rounded-md text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-card)] transition-colors"
                aria-label="Close resume"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div id="resume-print-area" className="p-6 sm:p-10 overflow-y-auto space-y-8 print:p-0 print:overflow-visible print:bg-white print:text-black">
            <header className="pb-6 border-b border-[var(--border-color)] print:border-gray-300">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                <div>
                  <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[var(--text-primary)] print:text-black">{hero.name}</h1>
                  <p className="mt-2 text-base text-[var(--text-secondary)] print:text-gray-700">{hero.title}</p>
                </div>
                <div className="text-sm text-[var(--text-secondary)] space-y-1.5 sm:text-right print:text-gray-700">
                  <div className="flex items-center sm:justify-end gap-2">
                    <Mail className="w-4 h-4 text-[var(--text-muted)] print:text-gray-500" />
                    <a href={`mailto:${hero.socials.email}`} className="hover:text-[var(--text-primary)] print:text-gray-700">{hero.socials.email}</a>
                  </div>
                  {hero.socials.phone && (
                    <div className="flex items-center sm:justify-end gap-2">
                      <Phone className="w-4 h-4 text-[var(--text-muted)] print:text-gray-500" />
                      <span>{hero.socials.phone}</span>
                    </div>
                  )}
                  <div className="flex items-center sm:justify-end gap-2">
                    <MapPin className="w-4 h-4 text-[var(--text-muted)] print:text-gray-500" />
                    <span>{about.location}</span>
                  </div>
                </div>
              </div>
            </header>

            <section>
              <h2 className="text-sm font-mono text-[var(--text-muted)] print:text-gray-500">Summary</h2>
              <p className="mt-3 text-sm text-[var(--text-secondary)] leading-relaxed print:text-gray-700">{hero.supportingBio} Currently Pursuing Agentic AI Engineering.</p>
            </section>

            <section>
              <h2 className="text-sm font-mono text-[var(--text-muted)] print:text-gray-500">Education</h2>
              <div className="mt-4 space-y-4">
                {publishedEducation.map((edu) => (
                  <div key={edu.id} className="grid grid-cols-1 sm:grid-cols-[1fr_auto] gap-1 sm:gap-4">
                    <div>
                      <div className="text-sm font-medium text-[var(--text-primary)] print:text-black">{edu.institution}</div>
                      <div className="text-sm text-[var(--text-secondary)] print:text-gray-700">{edu.degree}</div>
                      {edu.details && <p className="mt-1 text-sm text-[var(--text-muted)] leading-relaxed print:text-gray-600">{edu.details}</p>}
                    </div>
                    <div className="text-sm text-[var(--text-muted)] font-mono print:text-gray-500">{edu.period}</div>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-sm font-mono text-[var(--text-muted)] print:text-gray-500">Experience</h2>
              <div className="mt-4 space-y-5">
                {publishedExperience.map((exp) => (
                  <div key={exp.id} className="grid grid-cols-1 sm:grid-cols-[1fr_auto] gap-1 sm:gap-4">
                    <div>
                      <div className="text-sm font-medium text-[var(--text-primary)] print:text-black">{exp.role} — {exp.company}</div>
                      <div className="text-sm text-[var(--text-muted)] print:text-gray-500">{exp.location}</div>
                      {exp.description && <p className="mt-2 text-sm text-[var(--text-secondary)] leading-relaxed print:text-gray-700">{exp.description}</p>}
                      {exp.responsibilities?.length > 0 && (
                        <ul className="mt-2 space-y-1.5">
                          {exp.responsibilities.map((resp, idx) => (
                            <li key={idx} className="text-sm text-[var(--text-secondary)] leading-relaxed flex gap-2 print:text-gray-700">
                              <span className="text-[var(--text-muted)] print:text-gray-400">•</span>
                              <span>{resp}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                    <div className="text-sm text-[var(--text-muted)] font-mono whitespace-nowrap print:text-gray-500">{exp.period}</div>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-sm font-mono text-[var(--text-muted)] print:text-gray-500">Projects</h2>
              <div className="mt-4 space-y-4">
                {publishedProjects.map((proj) => (
                  <div key={proj.id}>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                      <span className="text-sm font-medium text-[var(--text-primary)] print:text-black">{proj.title}</span>
                      <span className="text-xs text-[var(--text-muted)] font-mono print:text-gray-500">{proj.technologies.slice(0, 4).join(', ')}</span>
                      {proj.githubUrl && (
                        <a href={proj.githubUrl} target="_blank" rel="noreferrer noopener" className="inline-flex items-center gap-1 text-xs text-[var(--text-muted)] hover:text-[var(--text-primary)] print:hidden">
                          <ExternalLink className="w-3 h-3" />Code
                        </a>
                      )}
                    </div>
                    <p className="mt-1 text-sm text-[var(--text-secondary)] leading-relaxed print:text-gray-700">{proj.tagline}</p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-sm font-mono text-[var(--text-muted)] print:text-gray-500">Skills</h2>
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {Object.entries(skillGroups).map(([category, names]) => (
                  <div key={category}>
                    <div className="text-sm font-medium text-[var(--text-primary)] print:text-black">{category}</div>
                    <p className="mt-1 text-sm text-[var(--text-secondary)] leading-relaxed print:text-gray-700">{(names as string[]).join(', ')}</p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-sm font-mono text-[var(--text-muted)] print:text-gray-500">Certifications</h2>
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {publishedCertifications.map((cert) => (
                  <div key={cert.id} className="shiny-card rounded-[10px] bg-[var(--bg-card)] px-4 py-3 print:border-gray-300 print:bg-white">
                    <div className="text-sm font-medium text-[var(--text-primary)] print:text-black">{cert.title}</div>
                    <div className="text-xs text-[var(--text-muted)] mt-1 print:text-gray-500">{cert.issuer} · {cert.year}</div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <div className="px-5 sm:px-6 py-4 border-t border-[var(--border-color)] bg-[var(--bg-primary)] flex items-center justify-between gap-3 text-xs text-[var(--text-muted)] print:hidden">
            <span>Source: portfolio profile data</span>
            <button
              onClick={onClose}
              className="px-3 py-1.5 rounded-md border border-[var(--border-color)] text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors"
            >
              Close
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};