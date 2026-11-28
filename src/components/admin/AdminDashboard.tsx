import React from 'react';
import { usePortfolio } from '../../context/PortfolioContext';
import { Mail, Layers, ArrowUpRight } from 'lucide-react';

interface AdminDashboardProps { onNavigateTab: (tab: any) => void; }

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ onNavigateTab }) => {
  const { analytics, messages, projects, hero } = usePortfolio();
  const unreadMessagesCount = messages.filter((m) => !m.isRead).length;

  const stats = [
    { title: 'Portfolio visits', value: analytics.totalVisits.toLocaleString() },
    { title: 'CV downloads', value: analytics.cvDownloads.toLocaleString() },
    { title: 'Projects', value: projects.length.toString() },
    { title: 'Messages', value: messages.length.toString(), meta: `${unreadMessagesCount} unread` },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-sm font-mono text-[var(--text-muted)]">Overview</p>
          <h2 className="mt-2 text-2xl font-semibold text-[var(--text-primary)] tracking-tight">Welcome, {hero.name}</h2>
          <p className="mt-2 text-sm text-[var(--text-secondary)]">Manage portfolio content, messages, and settings.</p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => onNavigateTab('messages')} className="inline-flex items-center gap-2 px-3 py-2 rounded-md border border-[var(--border-color)] text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)]"><Mail className="w-4 h-4" />Messages</button>
          <button onClick={() => onNavigateTab('projects')} className="inline-flex items-center gap-2 px-3 py-2 rounded-md bg-[var(--accent-primary)] text-[var(--accent-text-contrast)] text-sm"><Layers className="w-4 h-4" />Projects</button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <div key={stat.title} className="shiny-card rounded-[12px] bg-[var(--bg-card)] p-5">
            <div className="text-sm text-[var(--text-muted)]">{stat.title}</div>
            <div className="mt-2 text-2xl font-semibold text-[var(--text-primary)] font-mono">{stat.value}</div>
            {stat.meta && <div className="mt-1 text-xs text-[var(--text-secondary)]">{stat.meta}</div>}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="shiny-card rounded-[12px] bg-[var(--bg-card)] p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-[var(--text-primary)]">Recent messages</h3>
            <button onClick={() => onNavigateTab('messages')} className="text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] inline-flex items-center gap-1">View all <ArrowUpRight className="w-3.5 h-3.5" /></button>
          </div>
          <div className="space-y-3">
            {messages.slice(0, 4).map((msg) => (
              <button key={msg.id} onClick={() => onNavigateTab('messages')} className="w-full text-left p-3 rounded-md border border-[var(--border-color)] hover:border-[var(--border-strong)] transition-colors">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-sm text-[var(--text-primary)]">{msg.name}</span>
                  <span className="text-xs text-[var(--text-muted)]">{new Date(msg.createdAt || msg.timestamp || Date.now()).toLocaleDateString()}</span>
                </div>
                <div className="text-sm text-[var(--text-secondary)] mt-1">{msg.subject}</div>
                <div className="text-xs text-[var(--text-muted)] mt-1 line-clamp-1">{msg.message}</div>
              </button>
            ))}
            {messages.length === 0 && <div className="text-sm text-[var(--text-muted)]">No messages yet.</div>}
          </div>
        </div>

        <div className="shiny-card rounded-[12px] bg-[var(--bg-card)] p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-[var(--text-primary)]">Project views</h3>
            <button onClick={() => onNavigateTab('analytics')} className="text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] inline-flex items-center gap-1">Analytics <ArrowUpRight className="w-3.5 h-3.5" /></button>
          </div>
          <div className="space-y-2">
            {projects.map((proj) => (
              <div key={proj.id} className="flex items-center justify-between gap-3 py-2 border-b border-[var(--border-color)] last:border-0">
                <div>
                  <div className="text-sm text-[var(--text-primary)]">{proj.title}</div>
                  <div className="text-xs text-[var(--text-muted)]">{proj.category}</div>
                </div>
                <div className="text-sm font-mono text-[var(--text-secondary)]">{analytics.projectViews[proj.slug] || 0}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
