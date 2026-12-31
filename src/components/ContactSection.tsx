import { assetUrl } from '../../utils/assetUrl';
import { ArrowRight, CheckCircle2, Mail, MapPin, Phone } from 'lucide-react';
import { useState } from 'react';
import type { FormEvent } from 'react';
import { SITE_INFO } from '../data/siteData';

export default function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<{ type: 'idle' | 'error' | 'success'; text: string }>({
    type: 'idle',
    text: '',
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

    if (!name.trim() || !email.trim() || !subject || !message.trim()) {
      setStatus({ type: 'error', text: 'Please fill in all required fields.' });
      return;
    }
    if (!emailValid) {
      setStatus({ type: 'error', text: 'Please enter a valid email address.' });
      return;
    }

    setStatus({
      type: 'success',
      text: 'Quote enquiry prepared. Connect Formspree, EmailJS, or your backend API to deliver live submissions.',
    });
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
  };

  return (
    <section className="relative py-16 lg:py-20 overflow-hidden bg-[var(--navy)] text-white">
      <img
        src={assetUrl('images/contact-bg.png')}
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="absolute inset-0 w-full h-full object-cover opacity-25"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#062B4F]/95 via-[#0B5394]/85 to-[#062B4F]/90"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-5 space-y-5">
          <h2 className="font-heading font-bold text-3xl sm:text-4xl">Get in Touch</h2>
          <p className="text-sm sm:text-base text-white/85">
            Have a question or need a quote? We&apos;re here to help!
          </p>

          <div className="space-y-3 text-sm">
            <a
              href={`tel:${SITE_INFO.phone.replace(/\s+/g, '')}`}
              className="flex items-center gap-3 hover:text-[var(--fresh-green)] transition-colors"
            >
              <Phone className="w-4 h-4 text-[var(--fresh-green)] shrink-0" />
              <span>{SITE_INFO.phone}</span>
            </a>
            <a
              href={`mailto:${SITE_INFO.email}`}
              className="flex items-center gap-3 hover:text-[var(--fresh-green)] transition-colors"
            >
              <Mail className="w-4 h-4 text-[var(--fresh-green)] shrink-0" />
              <span>{SITE_INFO.email}</span>
            </a>
            <div className="flex items-center gap-3 text-white/90">
              <MapPin className="w-4 h-4 text-[var(--fresh-green)] shrink-0" />
              <span>{SITE_INFO.location}</span>
            </div>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="lg:col-span-7 bg-white text-[var(--ink)] rounded-3xl p-6 sm:p-8 shadow-2xl space-y-4"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Your Name *"
              value={name}
              onChange={(e) => setName(e.target.value)}
              aria-label="Your Name"
              className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:outline-none focus:border-[var(--emerald)] focus:ring-2 focus:ring-[var(--emerald)]/20"
            />
            <input
              type="email"
              placeholder="Your Email *"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-label="Your Email"
              className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:outline-none focus:border-[var(--emerald)] focus:ring-2 focus:ring-[var(--emerald)]/20"
            />
          </div>

          <select
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            aria-label="Subject"
            className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm bg-white focus:outline-none focus:border-[var(--emerald)] focus:ring-2 focus:ring-[var(--emerald)]/20"
          >
            <option value="">Select Subject *</option>
            <option value="quote">Request a Quote</option>
            <option value="products">Product Specifications</option>
            <option value="fabrication">Custom Fabrication</option>
            <option value="partnership">Supply &amp; Partnership</option>
          </select>

          <textarea
            rows={4}
            placeholder="Your Message *"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            aria-label="Your Message"
            className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:outline-none focus:border-[var(--emerald)] focus:ring-2 focus:ring-[var(--emerald)]/20"
          />

          {status.type !== 'idle' && (
            <div
              role="status"
              className={`flex items-center gap-2 text-xs sm:text-sm rounded-xl px-4 py-3 ${
                status.type === 'success'
                  ? 'bg-emerald-50 text-[var(--emerald)] border border-emerald-200'
                  : 'bg-red-50 text-red-700 border border-red-200'
              }`}
            >
              {status.type === 'success' && <CheckCircle2 className="w-4 h-4 shrink-0" />}
              <span>{status.text}</span>
            </div>
          )}

          <div className="flex justify-end">
            <button
              type="submit"
              className="group inline-flex items-center gap-2 rounded-full bg-[var(--emerald)] hover:bg-[#097344] text-white text-sm font-semibold px-7 py-3 shadow-md transition-all cursor-pointer"
            >
              <span>Send Message</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}

