import React, { useState } from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import { Mail, Phone, MapPin, Send, CheckCircle2, AlertCircle, Copy, RotateCw } from 'lucide-react';
import { motion } from 'motion/react';
import { ShinyButton } from './ui/shiny-button';

export const Contact: React.FC = () => {
  const { hero, about, submitContactMessage, showToast } = usePortfolio();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [formLoadTimestamp] = useState<number>(() => Date.now());
  const generateMathQuestion = () => {
    const num1 = Math.floor(Math.random() * 6) + 3;
    const num2 = Math.floor(Math.random() * 5) + 2;
    return { q: `${num1} + ${num2}`, ans: num1 + num2 };
  };
  const [challengeAnswer, setChallengeAnswer] = useState('');
  const [mathQuestion, setMathQuestion] = useState(generateMathQuestion);
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(label);
    showToast(`${label} copied`);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const handleRefreshMath = () => {
    setMathQuestion(generateMathQuestion());
    setChallengeAnswer('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    if (honeypot.trim() !== '') { setStatus('success'); return; }
    if (Date.now() - formLoadTimestamp < 2000) {
      setErrorMessage('Submission was too fast. Please try again.');
      setStatus('error');
      return;
    }
    try {
      const historyStr = localStorage.getItem('zubair_contact_ratelimit');
      const now = Date.now();
      const history: number[] = historyStr ? JSON.parse(historyStr) : [];
      const recent = history.filter((t) => now - t < 10 * 60 * 1000);
      if (recent.length >= 3) {
        setErrorMessage('Rate limit reached. Please email directly if needed.');
        setStatus('error');
        return;
      }
    } catch {}
    if (!name.trim()) { setErrorMessage('Please provide your name.'); setStatus('error'); return; }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) { setErrorMessage('Please provide a valid email address.'); setStatus('error'); return; }
    if (!message.trim() || message.trim().length < 10) { setErrorMessage('Please write a message with at least 10 characters.'); setStatus('error'); return; }
    if (parseInt(challengeAnswer.trim(), 10) !== mathQuestion.ans) { setErrorMessage('Security check answer is incorrect.'); setStatus('error'); return; }

    setStatus('loading');
    try {
      const res = await submitContactMessage({ name, email, subject: subject || 'Portfolio Inquiry', message });
      if (res.success) {
        try {
          const historyStr = localStorage.getItem('zubair_contact_ratelimit');
          const history: number[] = historyStr ? JSON.parse(historyStr) : [];
          history.push(Date.now());
          localStorage.setItem('zubair_contact_ratelimit', JSON.stringify(history));
        } catch {}
        setStatus('success');
        setName(''); setEmail(''); setSubject(''); setMessage(''); setChallengeAnswer('');
        showToast('Message sent successfully.');
      } else {
        setStatus('error');
        setErrorMessage(res.error || 'Failed to submit message.');
      }
    } catch {
      setStatus('error');
      setErrorMessage('Network error. Please email itszayn1379@gmail.com directly.');
    }
  };

  return (
    <section id="contact" className="py-20 md:py-28 border-t border-[var(--border-color)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.4 }} className="max-w-3xl">
          <p className="text-sm font-mono text-[var(--text-muted)]">Contact</p>
          <h2 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-tight text-[var(--text-primary)]">Get in touch</h2>
          <p className="mt-4 text-base text-[var(--text-secondary)] leading-relaxed">For project work, internships, or collaboration, send a message or reach out directly.</p>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-4 space-y-4">
            <div className="shiny-card rounded-[12px] bg-[var(--bg-card)] overflow-hidden">
              <div className="aspect-[4/3] bg-[var(--bg-secondary)] overflow-hidden">
                <img src={hero.avatarUrl} alt={`${hero.name} portrait`} referrerPolicy="no-referrer" className="w-full h-full object-cover object-top" />
              </div>
              <div className="p-5">
                <div className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
                  {hero.availabilityStatus}
                </div>
                <div className="mt-2 text-base font-semibold text-[var(--text-primary)]">{hero.name}</div>
                <div className="text-sm text-[var(--text-secondary)] mt-0.5">{hero.title}</div>
              </div>
            </div>
            <div className="shiny-card rounded-[12px] bg-[var(--bg-card)] p-5">
              <div className="flex items-start justify-between gap-3">
                <div className="flex gap-3">
                  <Mail className="w-4 h-4 text-[var(--text-muted)] mt-0.5" />
                  <div>
                    <div className="text-xs font-mono text-[var(--text-muted)]">Email</div>
                    <a href={`mailto:${hero.socials.email}`} className="text-sm text-[var(--text-primary)] hover:underline underline-offset-4">{hero.socials.email}</a>
                  </div>
                </div>
                <button onClick={() => handleCopy(hero.socials.email, 'Email')} className="text-[var(--text-muted)] hover:text-[var(--text-primary)]" aria-label="Copy email">{copiedField === 'Email' ? <CheckCircle2 className="w-4 h-4" /> : <Copy className="w-4 h-4" />}</button>
              </div>
            </div>
            <div className="shiny-card rounded-[12px] bg-[var(--bg-card)] p-5">
              <div className="flex items-start justify-between gap-3">
                <div className="flex gap-3">
                  <Phone className="w-4 h-4 text-[var(--text-muted)] mt-0.5" />
                  <div>
                    <div className="text-xs font-mono text-[var(--text-muted)]">Phone</div>
                    <a href={`tel:${hero.socials.phone}`} className="text-sm text-[var(--text-primary)] hover:underline underline-offset-4">{hero.socials.phone}</a>
                  </div>
                </div>
                <button onClick={() => handleCopy(hero.socials.phone || '', 'Phone')} className="text-[var(--text-muted)] hover:text-[var(--text-primary)]" aria-label="Copy phone">{copiedField === 'Phone' ? <CheckCircle2 className="w-4 h-4" /> : <Copy className="w-4 h-4" />}</button>
              </div>
            </div>
            <div className="shiny-card rounded-[12px] bg-[var(--bg-card)] p-5 flex gap-3">
              <MapPin className="w-4 h-4 text-[var(--text-muted)] mt-0.5" />
              <div>
                <div className="text-xs font-mono text-[var(--text-muted)]">Location</div>
                <div className="text-sm text-[var(--text-primary)]">{about.location}</div>
                <div className="text-xs text-[var(--text-muted)] mt-1">PKT, UTC+5</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="shiny-card rounded-[12px] bg-[var(--bg-card)] p-6 sm:p-7">
              {status === 'success' ? (
                <div className="py-10 text-center">
                  <CheckCircle2 className="w-8 h-8 text-[var(--text-secondary)] mx-auto" />
                  <h3 className="mt-4 text-lg font-medium text-[var(--text-primary)]">Message sent</h3>
                  <p className="mt-2 text-sm text-[var(--text-secondary)]">Thanks for reaching out. I’ll get back to you soon.</p>
                  <ShinyButton size="sm" onClick={() => setStatus('idle')} className="mt-5">Send another message</ShinyButton>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {status === 'error' && (
                    <div className="p-3 rounded-md border border-[var(--border-color)] bg-[var(--bg-secondary)] text-sm text-[var(--text-secondary)] flex items-center gap-2"><AlertCircle className="w-4 h-4" /><span>{errorMessage}</span></div>
                  )}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <label className="block">
                      <span className="text-sm text-[var(--text-secondary)]">Name</span>
                      <input type="text" required value={name} onChange={(e) => setName(e.target.value)} className="mt-1.5 w-full px-3 py-2.5 rounded-[8px] bg-[var(--bg-secondary)] border border-[var(--border-color)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--border-strong)]" />
                    </label>
                    <label className="block">
                      <span className="text-sm text-[var(--text-secondary)]">Email</span>
                      <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1.5 w-full px-3 py-2.5 rounded-[8px] bg-[var(--bg-secondary)] border border-[var(--border-color)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--border-strong)]" />
                    </label>
                  </div>
                  <label className="block">
                    <span className="text-sm text-[var(--text-secondary)]">Subject</span>
                    <input type="text" value={subject} onChange={(e) => setSubject(e.target.value)} className="mt-1.5 w-full px-3 py-2.5 rounded-[8px] bg-[var(--bg-secondary)] border border-[var(--border-color)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--border-strong)]" />
                  </label>
                  <label className="block">
                    <span className="text-sm text-[var(--text-secondary)]">Message</span>
                    <textarea required rows={5} value={message} onChange={(e) => setMessage(e.target.value)} className="mt-1.5 w-full px-3 py-2.5 rounded-[8px] bg-[var(--bg-secondary)] border border-[var(--border-color)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--border-strong)] resize-y" />
                  </label>

                  <div className="hidden" aria-hidden="true" style={{ display: 'none' }}>
                    <label htmlFor="bot_hp_check">Leave blank</label>
                    <input id="bot_hp_check" type="text" name="bot_hp_check" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} tabIndex={-1} autoComplete="off" />
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center gap-3 p-3 rounded-[8px] border border-[var(--border-color)] bg-[var(--bg-secondary)]">
                    <div className="flex items-center gap-2 text-sm text-[var(--text-secondary)]">
                      <span>Security check: {mathQuestion.q} = ?</span>
                      <button type="button" onClick={handleRefreshMath} className="text-[var(--text-muted)] hover:text-[var(--text-primary)]" aria-label="Refresh question"><RotateCw className="w-3.5 h-3.5" /></button>
                    </div>
                    <input type="text" required value={challengeAnswer} onChange={(e) => setChallengeAnswer(e.target.value)} className="w-24 px-3 py-2 rounded-md bg-[var(--bg-card)] border border-[var(--border-color)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--border-strong)]" />
                  </div>

                  <ShinyButton type="submit" disabled={status === 'loading'} className="inline-flex items-center justify-center gap-2">
                    {status === 'loading' ? 'Sending...' : <><Send className="w-4 h-4" /> Send message</>}
                  </ShinyButton>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};