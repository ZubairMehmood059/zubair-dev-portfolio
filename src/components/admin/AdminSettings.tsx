import React, { useRef } from 'react';
import { usePortfolio } from '../../context/PortfolioContext';
import { Download, Upload, RotateCcw } from 'lucide-react';

export const AdminSettings: React.FC = () => {
  const { exportDataJson, importDataJson, resetToInitialData, isPreviewMode, togglePreviewMode, showToast } = usePortfolio();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleExport = () => {
    const dataStr = exportDataJson();
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `zubair-portfolio-backup-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a); a.click(); document.body.removeChild(a); URL.revokeObjectURL(url);
    showToast('Portfolio configuration exported.');
  };

  const handleFileImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      if (content) {
        importDataJson(content);
      }
    };
    reader.readAsText(file);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleReset = () => {
    if (window.confirm('This will restore all data to the default resume content. Unexported changes will be lost. Proceed?')) {
      resetToInitialData();
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm font-mono text-[var(--text-muted)]">Settings</p>
        <h2 className="mt-2 text-2xl font-semibold text-[var(--text-primary)] tracking-tight">Backup and settings</h2>
        <p className="mt-1 text-sm text-[var(--text-secondary)]">Export, restore, preview, or reset portfolio data.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="shiny-card rounded-[12px] bg-[var(--bg-card)] p-5 sm:p-6 space-y-4">
          <h3 className="text-base font-medium text-[var(--text-primary)]">Data backup</h3>
          <p className="text-sm text-[var(--text-secondary)] leading-relaxed">Export the full portfolio state as JSON, or restore from a previous backup.</p>
          <div className="space-y-2">
            <button onClick={handleExport} className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md bg-[var(--accent-primary)] text-[var(--accent-text-contrast)] text-sm font-medium"><Download className="w-4 h-4" />Export JSON</button>
            <input type="file" ref={fileInputRef} accept=".json" onChange={handleFileImport} className="hidden" />
            <button onClick={() => fileInputRef.current?.click()} className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md border border-[var(--border-color)] text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)]"><Upload className="w-4 h-4" />Import JSON</button>
          </div>
        </div>

        <div className="shiny-card rounded-[12px] bg-[var(--bg-card)] p-5 sm:p-6 space-y-4">
          <h3 className="text-base font-medium text-[var(--text-primary)]">Preview mode</h3>
          <p className="text-sm text-[var(--text-secondary)] leading-relaxed">Preview unpublished draft items on the public layout before publishing.</p>
          <div className="flex items-center justify-between p-4 rounded-md border border-[var(--border-color)] bg-[var(--bg-secondary)]">
            <div>
              <div className="text-sm text-[var(--text-primary)]">Preview mode</div>
              <div className="text-xs text-[var(--text-muted)] mt-1">{isPreviewMode ? 'Showing draft/unpublished items' : 'Showing published items only'}</div>
            </div>
            <button onClick={togglePreviewMode} className={`px-3 py-1.5 rounded-md text-sm border transition-colors ${isPreviewMode ? 'bg-[var(--bg-elevated)] border-[var(--border-strong)] text-[var(--text-primary)]' : 'border-[var(--border-color)] text-[var(--text-secondary)]'}`}>{isPreviewMode ? 'Disable' : 'Enable'}</button>
          </div>
          <div className="text-xs font-mono text-[var(--text-muted)]">Build: Zubair.dev v2.4</div>
        </div>
      </div>

      <div className="shiny-card rounded-[12px] bg-[var(--bg-card)] p-5 sm:p-6 space-y-3">
        <h3 className="text-base font-medium text-[var(--text-primary)]">Reset to defaults</h3>
        <p className="text-sm text-[var(--text-secondary)] leading-relaxed">Restore all portfolio data to the default resume-grounded content.</p>
        <button onClick={handleReset} className="inline-flex items-center gap-2 px-4 py-2 rounded-md border border-[var(--border-color)] text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)]"><RotateCcw className="w-4 h-4" />Reset content</button>
      </div>
    </div>
  );
};
