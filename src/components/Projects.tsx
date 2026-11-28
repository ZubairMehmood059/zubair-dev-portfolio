import React, { useMemo, useState } from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import { Search, Github, ExternalLink, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ProjectItem } from '../types';
import { ShinyButton } from './ui/shiny-button';

export const Projects: React.FC = () => {
  const { projects, setSelectedProject, recordProjectView, isPreviewMode } = usePortfolio();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedTech, setSelectedTech] = useState<string>('All');
  const [onlyFeatured, setOnlyFeatured] = useState(false);
  const [sortBy, setSortBy] = useState<'featured' | 'newest' | 'alphabetical'>('featured');

  const allTechnologies = useMemo(() => {
    const set = new Set<string>();
    projects.forEach((p) => p.technologies.forEach((t) => set.add(t)));
    return ['All', ...Array.from(set)];
  }, [projects]);

  const categories = ['All', 'Full-Stack', 'Frontend', 'Security & Systems', 'Utilities'];

  const filteredProjects = useMemo(() => {
    return projects
      .filter((p) => {
        if (!isPreviewMode && !p.isPublished) return false;
        if (onlyFeatured && !p.isFeatured) return false;
        if (selectedCategory !== 'All' && p.category !== selectedCategory) return false;
        if (selectedTech !== 'All' && !p.technologies.includes(selectedTech)) return false;
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          return p.title.toLowerCase().includes(q) || p.tagline.toLowerCase().includes(q) || p.technologies.some((t) => t.toLowerCase().includes(q));
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'featured') {
          if (a.isFeatured && !b.isFeatured) return -1;
          if (!a.isFeatured && b.isFeatured) return 1;
          return a.order - b.order;
        }
        if (sortBy === 'newest') return b.order - a.order;
        if (sortBy === 'alphabetical') return a.title.localeCompare(b.title);
        return 0;
      });
  }, [projects, searchQuery, selectedCategory, selectedTech, onlyFeatured, sortBy, isPreviewMode]);

  const openProject = (project: ProjectItem) => {
    recordProjectView(project.slug);
    setSelectedProject(project);
  };

  return (
    <section id="projects" className="py-20 md:py-28 border-t border-[var(--border-color)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.4 }} className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-3xl">
            <p className="text-sm font-mono text-[var(--text-muted)]">Projects</p>
            <h2 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-tight text-[var(--text-primary)]">Selected work</h2>
            <p className="mt-4 text-base text-[var(--text-secondary)] leading-relaxed">Projects spanning web applications, interfaces, systems work, and practical utilities.</p>
          </div>
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-[var(--text-muted)] absolute left-3 top-1/2 -translate-y-1/2" />
            <input type="text" placeholder="Search projects" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="w-full pl-9 pr-3 py-2.5 rounded-[8px] bg-[var(--bg-card)] border border-[var(--border-color)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--border-strong)]" />
          </div>
        </motion.div>

        <div className="mt-8 shiny-card rounded-[12px] bg-[var(--bg-card)] p-4 sm:p-5 space-y-4">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button key={cat} onClick={() => setSelectedCategory(cat)} className={`px-3 py-2 rounded-md text-sm border transition-colors ${selectedCategory === cat ? 'bg-[var(--bg-elevated)] border-[var(--border-strong)] text-[var(--text-primary)]' : 'border-[var(--border-color)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'}`}>{cat}</button>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-3 text-sm">
            <label className="inline-flex items-center gap-2 text-[var(--text-secondary)]">
              <input type="checkbox" checked={onlyFeatured} onChange={(e) => setOnlyFeatured(e.target.checked)} className="accent-[var(--accent-primary)]" /> Featured only
            </label>
            <label className="inline-flex items-center gap-2 text-[var(--text-secondary)]">
              <span>Sort</span>
              <select value={sortBy} onChange={(e) => setSortBy(e.target.value as any)} className="bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-md px-2 py-1.5 text-sm text-[var(--text-primary)]">
                <option value="featured">Featured first</option>
                <option value="newest">Newest first</option>
                <option value="alphabetical">A to Z</option>
              </select>
            </label>
          </div>
          <div className="flex flex-wrap gap-2 pt-3 border-t border-[var(--border-color)]">
            {allTechnologies.map((tech) => (
              <button key={tech} onClick={() => setSelectedTech(tech)} className={`px-2.5 py-1.5 rounded-md text-xs font-mono border transition-colors ${selectedTech === tech ? 'bg-[var(--bg-elevated)] border-[var(--border-strong)] text-[var(--text-primary)]' : 'border-transparent text-[var(--text-muted)] hover:text-[var(--text-secondary)]'}`}>{tech}</button>
            ))}
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.article key={project.id} layout initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-30px' }} transition={{ duration: 0.3 }} className="shiny-card rounded-[12px] bg-[var(--bg-card)] overflow-hidden flex flex-col">
                <button onClick={() => openProject(project)} className="text-left block">
                  <div className="aspect-[16/9] bg-[var(--bg-secondary)] border-b border-[var(--border-color)] overflow-hidden">
                    <img src={project.imageUrl} alt={`${project.title} preview`} referrerPolicy="no-referrer" className="w-full h-full object-cover object-top" />
                  </div>
                </button>
                <div className="p-5 sm:p-6 flex flex-col flex-1">
                  <div className="flex items-center gap-2 text-xs text-[var(--text-muted)] font-mono">
                    <span>{project.category}</span><span>·</span><span>{project.status}</span>{project.isFeatured && <><span>·</span><span className="text-[var(--text-secondary)]">Featured</span></>}
                  </div>
                  <button onClick={() => openProject(project)} className="mt-3 text-left group inline-flex items-start gap-2">
                    <h3 className="text-xl font-medium text-[var(--text-primary)] tracking-tight">{project.title}</h3>
                    <ArrowUpRight className="w-4 h-4 mt-1 text-[var(--text-muted)] group-hover:text-[var(--text-primary)] transition-colors" />
                  </button>
                  <p className="mt-2 text-sm text-[var(--text-secondary)] leading-relaxed">{project.tagline}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.technologies.map((t, idx) => <span key={idx} className="px-2.5 py-1 rounded-md border border-[var(--border-color)] bg-[var(--bg-secondary)] text-xs text-[var(--text-secondary)]">{t}</span>)}
                  </div>
                  <div className="mt-6 pt-4 border-t border-[var(--border-color)] flex items-center justify-between gap-3">
                    <ShinyButton size="sm" onClick={() => openProject(project)}>Case study</ShinyButton>
                    <div className="flex items-center gap-2">
                      {project.githubUrl && <a href={project.githubUrl} target="_blank" rel="noreferrer noopener" className="p-2 rounded-md border border-[var(--border-color)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors" aria-label={`${project.title} GitHub`}><Github className="w-4 h-4" /></a>}
                      {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noreferrer noopener" className="inline-flex items-center gap-2 px-3 py-2 rounded-md border border-[var(--border-color)] text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors"><ExternalLink className="w-3.5 h-3.5" />Live</a>}
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>

        {filteredProjects.length === 0 && (
          <div className="mt-8 border border-[var(--border-color)] rounded-[12px] p-8 text-center">
            <p className="text-sm text-[var(--text-secondary)]">No projects match the current filters.</p>
            <ShinyButton size="sm" onClick={() => { setSearchQuery(''); setSelectedCategory('All'); setSelectedTech('All'); setOnlyFeatured(false); }} className="mt-3">Reset filters</ShinyButton>
          </div>
        )}
      </div>
    </section>
  );
};