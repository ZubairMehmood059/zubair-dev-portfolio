import React, { useMemo, useState } from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import { Search } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const Skills: React.FC = () => {
  const { skills, isPreviewMode } = usePortfolio();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const categories = ['All', 'Programming', 'Frontend', 'Backend / AI', 'Tools'];

  const filteredSkills = useMemo(() => {
    return skills.filter((s) => {
      if (!isPreviewMode && !s.isPublished) return false;
      const matchesCat = selectedCategory === 'All' || s.category === selectedCategory;
      const q = searchQuery.toLowerCase();
      const matchesSearch = s.name.toLowerCase().includes(q) || s.description.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [skills, selectedCategory, searchQuery, isPreviewMode]);

  return (
    <section id="skills" className="py-20 md:py-28 border-t border-[var(--border-color)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.4 }} className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-3xl">
            <p className="text-sm font-mono text-[var(--text-muted)]">Skills</p>
            <h2 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-tight text-[var(--text-primary)]">Tools and technologies</h2>
            <p className="mt-4 text-base text-[var(--text-secondary)] leading-relaxed">Languages, frameworks, and tools I use across coursework, client work, and personal projects.</p>
          </div>
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-[var(--text-muted)] absolute left-3 top-1/2 -translate-y-1/2" />
            <input type="text" placeholder="Search skills" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="w-full pl-9 pr-3 py-2.5 rounded-[8px] bg-[var(--bg-card)] border border-[var(--border-color)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--border-strong)]" />
          </div>
        </motion.div>

        <div className="mt-8 flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button key={cat} onClick={() => setSelectedCategory(cat)} className={`px-3 py-2 rounded-md text-sm transition-colors border ${selectedCategory === cat ? 'bg-[var(--bg-elevated)] border-[var(--border-strong)] text-[var(--text-primary)]' : 'bg-transparent border-[var(--border-color)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'}`}>
              {cat}
            </button>
          ))}
        </div>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <AnimatePresence>
            {filteredSkills.map((skill) => (
              <motion.div key={skill.id} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} className="shiny-card rounded-[12px] bg-[var(--bg-card)] p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-sm font-medium text-[var(--text-primary)]">{skill.name}</h3>
                    <p className="text-xs text-[var(--text-muted)] mt-1">{skill.category}</p>
                  </div>
                  <span className="text-[11px] font-mono text-[var(--text-secondary)] border border-[var(--border-color)] rounded px-2 py-1">{skill.proficiencyTier}</span>
                </div>
                <p className="mt-3 text-sm text-[var(--text-secondary)] leading-relaxed">{skill.description}</p>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {filteredSkills.length === 0 && (
          <div className="mt-8 border border-[var(--border-color)] rounded-[12px] p-8 text-center">
            <p className="text-sm text-[var(--text-secondary)]">No skills match “{searchQuery}”.</p>
            <button onClick={() => { setSearchQuery(''); setSelectedCategory('All'); }} className="mt-3 text-sm text-[var(--text-primary)] underline underline-offset-4">Reset filters</button>
          </div>
        )}
      </div>
    </section>
  );
};