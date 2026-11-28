import React, { useState } from 'react';
import { usePortfolio } from '../../context/PortfolioContext';
import { LayoutDashboard, User, Layers, Code2, Briefcase, Image, Mail, Palette, BarChart3, Globe, Lock, Settings, ArrowLeft, LogOut, Eye, Menu, X } from 'lucide-react';
import { AdminDashboard } from './AdminDashboard';
import { AdminHeroAbout } from './AdminHeroAbout';
import { AdminProjects } from './AdminProjects';
import { AdminSkills } from './AdminSkills';
import { AdminTimeline } from './AdminTimeline';
import { AdminMedia } from './AdminMedia';
import { AdminMessages } from './AdminMessages';
import { AdminThemes } from './AdminThemes';
import { AdminAnalytics } from './AdminAnalytics';
import { AdminSEO } from './AdminSEO';
import { AdminSecurity } from './AdminSecurity';
import { AdminSettings } from './AdminSettings';

interface AdminLayoutProps { onClose: () => void; }
type AdminTab = 'overview' | 'hero-about' | 'projects' | 'skills' | 'timeline' | 'media' | 'messages' | 'theme' | 'analytics' | 'seo' | 'security' | 'settings';

export const AdminLayout: React.FC<AdminLayoutProps> = ({ onClose }) => {
  const { hero, messages, adminLogout, isPreviewMode, togglePreviewMode, showToast } = usePortfolio();
  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const unreadMessagesCount = messages.filter((m) => !m.isRead).length;

  const navItems = [
    { id: 'overview', label: 'Overview', icon: <LayoutDashboard className="w-4 h-4" /> },
    { id: 'hero-about', label: 'Hero & profile', icon: <User className="w-4 h-4" /> },
    { id: 'projects', label: 'Projects', icon: <Layers className="w-4 h-4" /> },
    { id: 'skills', label: 'Skills', icon: <Code2 className="w-4 h-4" /> },
    { id: 'timeline', label: 'Timeline & certs', icon: <Briefcase className="w-4 h-4" /> },
    { id: 'media', label: 'Media', icon: <Image className="w-4 h-4" /> },
    { id: 'messages', label: 'Messages', icon: <Mail className="w-4 h-4" />, badge: unreadMessagesCount > 0 ? unreadMessagesCount : undefined },
    { id: 'theme', label: 'Theme', icon: <Palette className="w-4 h-4" /> },
    { id: 'analytics', label: 'Analytics', icon: <BarChart3 className="w-4 h-4" /> },
    { id: 'seo', label: 'SEO', icon: <Globe className="w-4 h-4" /> },
    { id: 'security', label: 'Security', icon: <Lock className="w-4 h-4" /> },
    { id: 'settings', label: 'Settings', icon: <Settings className="w-4 h-4" /> },
  ];

  const handleLogout = () => {
    adminLogout();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex flex-col overflow-hidden" style={{ backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)' }}>
      <header className="h-14 px-4 sm:px-6 border-b border-[var(--border-color)] bg-[var(--bg-primary)] flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <button onClick={() => setMobileNavOpen((v) => !v)} className="p-2 rounded-md text-[var(--text-secondary)] hover:text-[var(--text-primary)] lg:hidden" aria-label="Toggle navigation">{mobileNavOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}</button>
          <button onClick={onClose} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md border border-[var(--border-color)] text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors"><ArrowLeft className="w-4 h-4" /><span className="hidden sm:inline">Public site</span></button>
          <div className="sm:hidden relative w-7 h-7 rounded-lg flex items-center justify-center shrink-0">
            <span className="absolute inset-0 rounded-lg bg-gradient-to-br from-[#D4B07A] to-[#A8895C] opacity-90" />
            <span className="absolute inset-[1px] rounded-[7px] bg-[var(--bg-primary)]/92" />
            <span className="relative text-[9px] font-bold text-[var(--accent-primary)] font-heading">ZM</span>
          </div>
          <div className="hidden sm:flex items-center gap-2 pl-3 border-l border-[var(--border-color)] text-sm text-[var(--text-secondary)]">
            <span className="relative w-7 h-7 rounded-lg flex items-center justify-center shrink-0">
              <span className="absolute inset-0 rounded-lg bg-gradient-to-br from-[#D4B07A] to-[#A8895C] opacity-90" />
              <span className="absolute inset-[1px] rounded-[7px] bg-[var(--bg-primary)]/92" />
              <span className="relative text-[9px] font-bold text-[var(--accent-primary)] font-heading">ZM</span>
            </span>
            <span>Admin CMS</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={togglePreviewMode} className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-md text-sm border transition-colors ${isPreviewMode ? 'bg-[var(--bg-elevated)] border-[var(--border-strong)] text-[var(--text-primary)]' : 'border-[var(--border-color)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'}`}><Eye className="w-4 h-4" /><span className="hidden sm:inline">Preview</span><span className="font-mono text-xs">{isPreviewMode ? 'On' : 'Off'}</span></button>
          <button onClick={handleLogout} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md border border-[var(--border-color)] text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"><LogOut className="w-4 h-4" /><span className="hidden sm:inline">Logout</span></button>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden relative">
        <aside className={`fixed inset-y-14 left-0 z-30 w-60 bg-[var(--bg-primary)] border-r border-[var(--border-color)] p-3 flex flex-col justify-between transition-transform duration-200 lg:static lg:translate-x-0 ${mobileNavOpen ? 'translate-x-0' : '-translate-x-full'}`}>
          <div className="space-y-1 overflow-y-auto">
            <div className="px-3 py-2 text-[11px] font-mono text-[var(--text-muted)]">Configuration</div>
            {navItems.map((item) => {
              const active = activeTab === item.id;
              return (
                <button key={item.id} onClick={() => { setActiveTab(item.id as AdminTab); setMobileNavOpen(false); }} className={`w-full flex items-center justify-between px-3 py-2 rounded-md text-sm transition-colors ${active ? 'bg-[var(--bg-card)] text-[var(--text-primary)] border border-[var(--border-color)]' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-card)] border border-transparent'}`}>
                  <div className="flex items-center gap-2.5">{item.icon}<span>{item.label}</span></div>
                  {item.badge !== undefined && <span className="px-1.5 py-0.5 rounded text-[11px] font-mono bg-[var(--accent-subtle)] text-[var(--text-primary)] border border-[var(--accent-border)]">{item.badge}</span>}
                </button>
              );
            })}
          </div>
          <div className="pt-3 border-t border-[var(--border-color)] px-3 text-xs text-[var(--text-muted)]">
            <div className="text-[var(--text-secondary)]">{hero.name}</div>
            <div className="mt-1">SSUET · Software Engineering</div>
          </div>
        </aside>

        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8" style={{ backgroundColor: 'var(--bg-primary)' }}>
          <div className="max-w-6xl mx-auto">
            {activeTab === 'overview' && <AdminDashboard onNavigateTab={setActiveTab} />}
            {activeTab === 'hero-about' && <AdminHeroAbout />}
            {activeTab === 'projects' && <AdminProjects />}
            {activeTab === 'skills' && <AdminSkills />}
            {activeTab === 'timeline' && <AdminTimeline />}
            {activeTab === 'media' && <AdminMedia />}
            {activeTab === 'messages' && <AdminMessages />}
            {activeTab === 'theme' && <AdminThemes />}
            {activeTab === 'analytics' && <AdminAnalytics />}
            {activeTab === 'seo' && <AdminSEO />}
            {activeTab === 'security' && <AdminSecurity />}
            {activeTab === 'settings' && <AdminSettings />}
          </div>
        </main>
      </div>
    </div>
  );
};
