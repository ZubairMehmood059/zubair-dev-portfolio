import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface FAQItem { question: string; answer: string; category: string; }

const faqs: FAQItem[] = [
  { category: 'Education', question: 'Where are you currently studying?', answer: 'I am pursuing a Bachelor of Science in Software Engineering at Sir Syed University of Engineering and Technology (SSUET), Karachi, currently in my 5th semester.' },
  { category: 'Experience', question: 'Do you have professional work experience?', answer: 'I have 2+ years of hands-on project experience, including freelance frontend work and academic/personal projects across web and Python-based applications.' },
  { category: 'Skills', question: 'What is your primary tech stack?', answer: 'I mainly work with React, TypeScript, JavaScript, Python, Flask, Node.js, SQL/NoSQL databases, and I am actively building applied AI/ML skills.' },
  { category: 'Availability', question: 'Are you available for internships or freelance work?', answer: 'Yes. I am open to internships, junior roles, and freelance opportunities where I can contribute to real products and continue learning.' },
  { category: 'Projects', question: 'What kind of projects do you build?', answer: 'I build full-stack web applications, frontend interfaces, Python tools, and project prototypes that focus on clear architecture and practical user value.' },
  { category: 'Contact', question: 'What is the best way to reach you?', answer: 'You can use the contact form on this site or email me directly at itszayn1379@gmail.com. I usually respond within 24 hours.' },
];

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const categories = ['All', ...Array.from(new Set(faqs.map((f) => f.category)))];
  const filteredFaqs = activeCategory === 'All' ? faqs : faqs.filter((f) => f.category === activeCategory);

  return (
    <section id="faq" className="py-20 md:py-28 border-t border-[var(--border-color)]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.4 }}>
          <p className="text-sm font-mono text-[var(--text-muted)]">FAQ</p>
          <h2 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-tight text-[var(--text-primary)]">Common questions</h2>
        </motion.div>

        <div className="mt-8 flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button key={cat} onClick={() => { setActiveCategory(cat); setOpenIndex(null); }} className={`px-3 py-2 rounded-md text-sm border transition-colors ${activeCategory === cat ? 'bg-[var(--bg-elevated)] border-[var(--border-strong)] text-[var(--text-primary)]' : 'border-[var(--border-color)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'}`}>{cat}</button>
          ))}
        </div>

        <div className="mt-8 space-y-3">
          {filteredFaqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={`${faq.question}-${index}`} className="shiny-card rounded-[10px] bg-[var(--bg-card)]">
                <button onClick={() => setOpenIndex(isOpen ? null : index)} className="w-full flex items-center justify-between gap-4 p-4 sm:p-5 text-left group" aria-expanded={isOpen}>
                  <span className={`text-sm sm:text-base font-medium transition-colors ${isOpen ? 'text-[var(--accent-primary)]' : 'text-[var(--text-primary)]'}`}>{faq.question}</span>
                  <span className={`shrink-0 w-8 h-8 rounded-full border flex items-center justify-center transition-all duration-300 ${isOpen ? 'bg-[rgba(212,176,122,0.12)] border-[rgba(212,176,122,0.35)] text-[var(--accent-primary)] rotate-45' : 'border-[var(--border-color)] text-[var(--text-muted)] group-hover:border-[rgba(212,176,122,0.3)] group-hover:text-[var(--accent-primary)]'}`}>
                    <Plus className="w-4 h-4" />
                  </span>
                </button>
                <AnimatePresence>
                  {isOpen && (
                    <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.2 }} className="overflow-hidden">
                      <div className="px-4 sm:px-5 pb-5 text-sm text-[var(--text-secondary)] leading-relaxed border-t border-[var(--border-color)] pt-4">{faq.answer}</div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};