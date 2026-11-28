import React, { useState } from 'react';
import { usePortfolio } from '../../context/PortfolioContext';
import { Mail, Trash2, Clock, Send, Search, Inbox } from 'lucide-react';
import { ContactMessage } from '../../types';

export const AdminMessages: React.FC = () => {
  const { messages, markMessageRead, deleteMessage, showToast } = usePortfolio();
  const [selectedMessage, setSelectedMessage] = useState<ContactMessage | null>(messages.length > 0 ? messages[0] : null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'unread'>('all');

  const filtered = messages.filter((m) => {
    if (filterType === 'unread' && m.isRead) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return m.name.toLowerCase().includes(q) || m.email.toLowerCase().includes(q) || m.subject.toLowerCase().includes(q) || m.message.toLowerCase().includes(q);
    }
    return true;
  });

  const handleSelectMessage = (msg: ContactMessage) => { setSelectedMessage(msg); if (!msg.isRead) markMessageRead(msg.id, true); };
  const handleDelete = (id: string) => {
    if (window.confirm('Delete this message from inbox?')) { deleteMessage(id); showToast('Message deleted.'); if (selectedMessage?.id === id) setSelectedMessage(null); }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-sm font-mono text-[var(--text-muted)]">Messages</p>
          <h2 className="mt-2 text-2xl font-semibold text-[var(--text-primary)] tracking-tight">Inbox</h2>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">Contact form submissions stored in the local admin inbox.</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="w-4 h-4 text-[var(--text-muted)] absolute left-3 top-1/2 -translate-y-1/2" />
            <input type="text" placeholder="Search messages" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="pl-9 pr-3 py-2 rounded-md bg-[var(--bg-card)] border border-[var(--border-color)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--border-strong)] w-52" />
          </div>
          <div className="flex rounded-md border border-[var(--border-color)] overflow-hidden">
            <button onClick={() => setFilterType('all')} className={`px-3 py-2 text-sm ${filterType === 'all' ? 'bg-[var(--bg-elevated)] text-[var(--text-primary)]' : 'text-[var(--text-secondary)] bg-[var(--bg-card)]'}`}>All</button>
            <button onClick={() => setFilterType('unread')} className={`px-3 py-2 text-sm border-l border-[var(--border-color)] ${filterType === 'unread' ? 'bg-[var(--bg-elevated)] text-[var(--text-primary)]' : 'text-[var(--text-secondary)] bg-[var(--bg-card)]'}`}>Unread</button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 space-y-2 max-h-[640px] overflow-y-auto pr-1">
          {filtered.map((msg) => {
            const selected = selectedMessage?.id === msg.id;
            return (
              <button key={msg.id} onClick={() => handleSelectMessage(msg)} className={`w-full text-left p-4 rounded-[10px] border transition-colors ${selected ? 'bg-[var(--bg-elevated)] border-[var(--border-strong)]' : 'bg-[var(--bg-card)] border-[var(--border-color)] hover:border-[var(--border-strong)]'}`}>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0"><span className={`w-1.5 h-1.5 rounded-full shrink-0 ${msg.isRead ? 'bg-transparent' : 'bg-[var(--accent-primary)]'}`} /><span className="text-sm text-[var(--text-primary)] truncate">{msg.name}</span></div>
                  <span className="text-xs text-[var(--text-muted)] shrink-0">{new Date(msg.createdAt || msg.timestamp || Date.now()).toLocaleDateString()}</span>
                </div>
                <div className="text-sm text-[var(--text-secondary)] mt-1 truncate">{msg.subject}</div>
                <div className="text-xs text-[var(--text-muted)] mt-1 line-clamp-2">{msg.message}</div>
              </button>
            );
          })}
          {filtered.length === 0 && <div className="p-8 text-center border border-[var(--border-color)] rounded-[12px] text-sm text-[var(--text-muted)]"><Inbox className="w-5 h-5 mx-auto mb-2" />No messages found.</div>}
        </div>

        <div className="lg:col-span-7">
          {selectedMessage ? (
            <div className="shiny-card rounded-[12px] bg-[var(--bg-card)] p-5 sm:p-6">
              <div className="flex items-start justify-between gap-4 border-b border-[var(--border-color)] pb-4">
                <div>
                  <h3 className="text-lg font-medium text-[var(--text-primary)]">{selectedMessage.subject}</h3>
                  <div className="text-sm text-[var(--text-secondary)] mt-1">{selectedMessage.name} &lt;{selectedMessage.email}&gt;</div>
                  <div className="text-xs text-[var(--text-muted)] mt-2 inline-flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" />{new Date(selectedMessage.createdAt || selectedMessage.timestamp || Date.now()).toLocaleString()}</div>
                </div>
                <div className="flex items-center gap-2">
                  <a href={`mailto:${selectedMessage.email}?subject=Re: ${encodeURIComponent(selectedMessage.subject)}`} className="inline-flex items-center gap-2 px-3 py-2 rounded-md bg-[var(--accent-primary)] text-[var(--accent-text-contrast)] text-sm"><Send className="w-4 h-4" />Reply</a>
                  <button onClick={() => handleDelete(selectedMessage.id)} className="p-2 rounded-md border border-[var(--border-color)] text-[var(--text-muted)] hover:text-[var(--text-primary)]" title="Delete"><Trash2 className="w-4 h-4" /></button>
                </div>
              </div>
              <div className="mt-4 text-sm text-[var(--text-secondary)] leading-relaxed whitespace-pre-wrap bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-[10px] p-4 min-h-[180px]">{selectedMessage.message}</div>
              <div className="mt-4 flex items-center justify-between text-xs text-[var(--text-muted)]">
                <button onClick={() => markMessageRead(selectedMessage.id, !selectedMessage.isRead)} className="hover:text-[var(--text-primary)]">Mark as {selectedMessage.isRead ? 'unread' : 'read'}</button>
                <span className="font-mono">ID: {selectedMessage.id}</span>
              </div>
            </div>
          ) : (
            <div className="shiny-card rounded-[12px] bg-[var(--bg-card)] p-12 text-center text-sm text-[var(--text-muted)]"><Mail className="w-5 h-5 mx-auto mb-2" />Select a message to read it.</div>
          )}
        </div>
      </div>
    </div>
  );
};
