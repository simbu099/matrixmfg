import { ArrowRight, CheckCircle2, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { SITE_INFO } from '../data/siteData';

interface QuoteModalProps {
  open: boolean;
  defaultSubject?: string;
  onClose: () => void;
}

export default function QuoteModal({
  open,
  defaultSubject = 'quote',
  onClose,
}: QuoteModalProps) {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState(defaultSubject);
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'error' | 'success'>('idle');
  const [errorText, setErrorText] = useState('');

  useEffect(() => {
    setSubject(defaultSubject);
  }, [defaultSubject]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus('error');
      setErrorText('Name, email, and requirement details are required.');
      return;
    }
    if (!validEmail) {
      setStatus('error');
      setErrorText('Enter a valid work email address.');
      return;
    }
    setStatus('success');
    setErrorText('');
    setName('');
    setCompany('');
    setEmail('');
    setMessage('');
  };

  return (
    <div
      className="fixed inset-0 z-[70] bg-[#062B4F]/75 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Request a quote or booking form"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl rounded-3xl bg-white text-[var(--ink)] shadow-2xl border border-slate-100 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-[var(--navy)] text-white px-6 py-5 flex items-center justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--fresh-green)]">
              {SITE_INFO.brand} Booking Desk
            </p>
            <h2 className="font-heading font-bold text-xl">Book Production / Get a Quote</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close booking form"
            className="p-2 rounded-xl text-white/80 hover:text-white hover:bg-white/10 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate className="p-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <input
              type="text"
              placeholder="Your Name *"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:outline-none focus:border-[var(--emerald)] focus:ring-2 focus:ring-[var(--emerald)]/20"
            />
            <input
              type="text"
              placeholder="Company Name"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:outline-none focus:border-[var(--emerald)] focus:ring-2 focus:ring-[var(--emerald)]/20"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <input
              type="email"
              placeholder="Work Email *"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:outline-none focus:border-[var(--emerald)] focus:ring-2 focus:ring-[var(--emerald)]/20"
            />
            <select
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm bg-white focus:outline-none focus:border-[var(--emerald)] focus:ring-2 focus:ring-[var(--emerald)]/20"
            >
              <option value="quote">Get a Quote</option>
              <option value="plastic">Plastic Products</option>
              <option value="metal">Metal Products</option>
              <option value="industrial">Industrial Components</option>
              <option value="custom">Custom Fabrication</option>
            </select>
          </div>

          <textarea
            rows={4}
            placeholder="Estimated quantity, material grade, and delivery timeline *"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:outline-none focus:border-[var(--emerald)] focus:ring-2 focus:ring-[var(--emerald)]/20"
          />

          {status === 'error' && (
            <p className="text-xs sm:text-sm text-red-700 bg-red-50 border border-red-200 rounded-xl px-4 py-2.5">
              {errorText}
            </p>
          )}

          {status === 'success' && (
            <div className="flex items-center gap-2 text-xs sm:text-sm text-[var(--emerald)] bg-emerald-50 border border-emerald-200 rounded-xl px-4 py-2.5">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>
                Booking request captured locally. Connect Formspree, EmailJS, or your API endpoint to send live leads.
              </span>
            </div>
          )}

          <div className="flex items-center justify-end gap-3 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="rounded-full border border-slate-200 px-5 py-2.5 text-sm font-medium text-[var(--ink)] hover:bg-slate-50 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="group inline-flex items-center gap-2 rounded-full bg-[var(--emerald)] hover:bg-[#097344] text-white text-sm font-semibold px-6 py-2.5 shadow-md cursor-pointer"
            >
              <span>Submit Booking</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
