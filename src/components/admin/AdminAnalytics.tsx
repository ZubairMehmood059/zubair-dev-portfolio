import React from 'react';
import { usePortfolio } from '../../context/PortfolioContext';
import { RotateCcw } from 'lucide-react';

export const AdminAnalytics: React.FC = () => {
  const { analytics, projects, resetAnalytics, showToast } = usePortfolio();
  const totalProjectViews = (Object.values(analytics.projectViews) as number[]).reduce((a, b) => a + Number(b), 0);

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-sm font-mono text-[var(--text-muted)]">Analytics</p>
          <h2 className="mt-2 text-2xl font-semibold text-[var(--text-primary)] tracking-tight">Performance overview</h2>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">Client-side engagement metrics stored locally in this browser.</p>
        </div>
        <button onClick={() => { if (window.confirm('Reset all analytics counters to zero?')) { resetAnalytics(); showToast('Analytics counters reset.'); } }} className="inline-flex items-center gap-2 px-3 py-2 rounded-md border border-[var(--border-color)] text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)]"><RotateCcw className="w-4 h-4" />Reset counters</button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="shiny-card rounded-[12px] bg-[var(--bg-card)] p-5"><div className="text-sm text-[var(--text-muted)]">Total visits</div><div className="mt-2 text-2xl font-semibold font-mono text-[var(--text-primary)]">{analytics.totalVisits.toLocaleString()}</div></div>
        <div className="shiny-card rounded-[12px] bg-[var(--bg-card)] p-5"><div className="text-sm text-[var(--text-muted)]">CV downloads</div><div className="mt-2 text-2xl font-semibold font-mono text-[var(--text-primary)]">{analytics.cvDownloads.toLocaleString()}</div></div>
        <div className="shiny-card rounded-[12px] bg-[var(--bg-card)] p-5"><div className="text-sm text-[var(--text-muted)]">Project case study views</div><div className="mt-2 text-2xl font-semibold font-mono text-[var(--text-primary)]">{totalProjectViews}</div></div>
      </div>

      <div className="shiny-card rounded-[12px] bg-[var(--bg-card)] p-5 sm:p-6">
        <h3 className="text-base font-medium text-[var(--text-primary)]">Project engagement</h3>
        <div className="mt-4 space-y-4">
          {projects.map((proj) => {
            const views = Number(analytics.projectViews[proj.slug] || 0);
            const pct = Math.round((views / (totalProjectViews || 1)) * 100);
            return (
              <div key={proj.id}>
                <div className="flex items-center justify-between text-sm gap-4"><span className="text-[var(--text-secondary)]">{proj.title}</span><span className="font-mono text-[var(--text-muted)]">{views} ({pct}%)</span></div>
                <div className="mt-2 h-1.5 w-full bg-[var(--bg-secondary)] rounded-full overflow-hidden border border-[var(--border-color)]"><div className="h-full bg-[var(--accent-primary)]" style={{ width: `${pct}%` }} /></div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="shiny-card rounded-[12px] bg-[var(--bg-card)] p-5">
          <h4 className="text-sm font-medium text-[var(--text-primary)]">Estimated devices</h4>
          <div className="mt-3 space-y-2 text-sm text-[var(--text-secondary)]">
            <div className="flex justify-between"><span>Desktop / laptop</span><span className="font-mono text-[var(--text-muted)]">68%</span></div>
            <div className="flex justify-between"><span>Mobile</span><span className="font-mono text-[var(--text-muted)]">28%</span></div>
            <div className="flex justify-between"><span>Tablet</span><span className="font-mono text-[var(--text-muted)]">4%</span></div>
          </div>
        </div>
        <div className="shiny-card rounded-[12px] bg-[var(--bg-card)] p-5">
          <h4 className="text-sm font-medium text-[var(--text-primary)]">Referral sources</h4>
          <div className="mt-3 space-y-2 text-sm text-[var(--text-secondary)]">
            <div className="flex justify-between"><span>Direct</span><span className="font-mono text-[var(--text-muted)]">54%</span></div>
            <div className="flex justify-between"><span>LinkedIn</span><span className="font-mono text-[var(--text-muted)]">31%</span></div>
            <div className="flex justify-between"><span>GitHub</span><span className="font-mono text-[var(--text-muted)]">15%</span></div>
          </div>
        </div>
      </div>
    </div>
  );
};
