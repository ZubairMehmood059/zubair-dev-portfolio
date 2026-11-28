import React from 'react';
import { useReducedMotion } from 'motion/react';

type TechItem = { name: string; slug: string; color: string; group: string };

const techStack: TechItem[] = [
  { name: 'React', slug: 'react', color: '61DAFB', group: 'Frontend' },
  { name: 'Next.js', slug: 'nextdotjs', color: 'EDEDED', group: 'Frontend' },
  { name: 'TypeScript', slug: 'typescript', color: '3178C6', group: 'Frontend' },
  { name: 'JavaScript', slug: 'javascript', color: 'F7DF1E', group: 'Frontend' },
  { name: 'Tailwind CSS', slug: 'tailwindcss', color: '06B6D4', group: 'Frontend' },
  { name: 'Node.js', slug: 'nodedotjs', color: '5FA04E', group: 'Backend' },
  { name: 'Python', slug: 'python', color: '3776AB', group: 'Backend' },
  { name: 'Flask', slug: 'flask', color: 'EDEDED', group: 'Backend' },
  { name: 'PostgreSQL', slug: 'postgresql', color: '4169E1', group: 'Data' },
  { name: 'MongoDB', slug: 'mongodb', color: '47A248', group: 'Data' },
  { name: 'Firebase', slug: 'firebase', color: 'DD2C00', group: 'Data' },
  { name: 'OpenAI', slug: 'openai', color: 'EDEDED', group: 'AI' },
  { name: 'Git', slug: 'git', color: 'F05032', group: 'Tools' },
  { name: 'Docker', slug: 'docker', color: '2496ED', group: 'Tools' },
  { name: 'Vite', slug: 'vite', color: '646CFF', group: 'Tools' },
];

const OpenAIIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5 object-contain opacity-85 group-hover:opacity-100 transition-opacity" fill="#EDEDED" aria-hidden="true">
    <path d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142-.0852 4.783-2.7582a.7712.7712 0 0 0 .7806 0l5.8428 3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 21.052a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.8956zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z" />
  </svg>
);

const TechPill: React.FC<{ item: TechItem }> = ({ item }) => (
  <div className="tech-pill group flex items-center gap-3 px-4 py-3 rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)]/80 backdrop-blur-sm shrink-0 transition-all duration-300 hover:border-[rgba(212,176,122,0.35)] hover:bg-[var(--bg-elevated)]">
    {item.slug === 'openai' ? (
      <OpenAIIcon />
    ) : (
      <img
        src={`https://cdn.simpleicons.org/${item.slug}/${item.color}`}
        alt=""
        width={20}
        height={20}
        loading="lazy"
        className="w-5 h-5 object-contain opacity-85 group-hover:opacity-100 transition-opacity"
        aria-hidden="true"
      />
    )}
    <span className="text-sm text-[var(--text-secondary)] group-hover:text-[var(--text-primary)] whitespace-nowrap transition-colors">{item.name}</span>
  </div>
);

export const TechMarquee: React.FC = () => {
  const reduceMotion = useReducedMotion();
  const items = [...techStack, ...techStack];

  return (
    <section aria-label="Tech stack" className="relative py-10 sm:py-12 border-t border-[var(--border-color)] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
          <div>
            <p className="text-sm font-mono text-[var(--text-muted)]">Tech stack</p>
            <h2 className="mt-2 text-lg sm:text-xl font-medium text-[var(--text-primary)] tracking-tight">Tools I build with as a Full Stack & AI Engineer</h2>
          </div>
          <p className="text-xs font-mono text-[var(--text-muted)]">Frontend · Backend · Data · AI · Tools</p>
        </div>
      </div>

      <div className="relative">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-24 bg-gradient-to-r from-[var(--bg-primary)] to-transparent z-10" aria-hidden="true" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-24 bg-gradient-to-l from-[var(--bg-primary)] to-transparent z-10" aria-hidden="true" />

        <div className="marquee group/marquee">
          <div
            className={`marquee-track flex gap-4 w-max ${reduceMotion ? 'flex-wrap justify-center px-4 sm:px-6 lg:px-8 w-auto' : 'animate-marquee group-hover/marquee:[animation-play-state:paused]'}`}
          >
            {(reduceMotion ? techStack : items).map((item, idx) => (
              <TechPill key={`${item.slug}-${idx}`} item={item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
