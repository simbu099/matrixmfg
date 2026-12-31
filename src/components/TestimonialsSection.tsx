import { useEffect, useState } from 'react';
import { TESTIMONIALS } from '../data/siteData';
import type { TestimonialItem } from '../data/siteData';
import { assetUrl } from '../utils/assetUrl';

function isReview(value: unknown): value is TestimonialItem {
  if (typeof value !== 'object' || value === null) return false;
  const item = value as Partial<Record<keyof TestimonialItem, unknown>>;
  return (['name', 'role', 'quote', 'image'] as const).every((key) => typeof item[key] === 'string');
}

function resolveImage(src: string): string {
  if (!src) return '';
  if (/^(https?:\/\/|data:|blob:)/i.test(src)) return src;
  return assetUrl(src);
}

function Avatar({ item }: { item: TestimonialItem }) {
  const [failed, setFailed] = useState(false);
  const initials = item.name.split(' ').map((part) => part[0]).join('').slice(0, 2);
  const base = 'w-14 h-14 rounded-full shrink-0';
  const src = resolveImage(item.image);

  return failed || !src ? (
    <span className={`${base} flex items-center justify-center bg-[var(--industrial-blue)] text-white font-semibold`}>
      {initials}
    </span>
  ) : (
    <img src={src} alt={item.name} onError={() => setFailed(true)} className={`${base} object-cover`} />
  );
}

export function ClientSaySection() {
  const [items, setItems] = useState<TestimonialItem[]>(TESTIMONIALS);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  // Edit public/testimonials.json to update reviews; siteData.ts is the fallback.
  useEffect(() => {
    fetch(assetUrl('testimonials.json'), { cache: 'no-cache' })
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error(res.statusText))))
      .then((data: unknown) => {
        const valid = Array.isArray(data) ? data.filter(isReview) : [];
        if (valid.length) setItems(valid);
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (paused || items.length < 2) return;
    const id = window.setInterval(() => setActive((i) => i + 1), 4000);
    return () => window.clearInterval(id);
  }, [paused, items.length]);

  const count = items.length;
  if (!count) return null;
  const current = active % count;
  // previous, spotlight, next
  const order = count < 3 ? items.map((_, i) => i) : [-1, 0, 1].map((o) => (current + o + count) % count);

  return (
    <section className="py-12 lg:py-16 bg-[var(--ice-blue)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="font-heading font-bold text-2xl sm:text-4xl text-[var(--navy)] text-center mb-8">
          What Our Clients Say
        </h2>
        <div
          className="grid grid-cols-1 md:grid-cols-3 gap-5 items-center"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {order.map((i) => {
            const item = items[i];
            const spot = i === current;
            return (
              <figure
                key={`${item.name}-${i}`}
                className={`rounded-2xl bg-white p-6 border transition-all duration-500 ${
                  spot ? 'border-[var(--emerald)] shadow-xl md:scale-105' : 'hidden md:block border-slate-200 opacity-70'
                }`}
              >
                <blockquote className="text-sm text-[var(--ink)]">&ldquo;{item.quote}&rdquo;</blockquote>
                <figcaption className="mt-4 flex items-center gap-3">
                  <Avatar key={item.image} item={item} />
                  <span>
                    <span className="block font-semibold text-sm text-[var(--navy)]">{item.name}</span>
                    <span className="block text-xs text-[var(--ink)]/70">{item.role}</span>
                  </span>
                </figcaption>
              </figure>
            );
          })}
        </div>
        <div className="mt-6 flex justify-center gap-2">
          {items.map((item, i) => (
            <button
              key={`${item.name}-${i}`}
              type="button"
              aria-label={`Show review from ${item.name}`}
              onClick={() => setActive(i)}
              className={`h-2.5 rounded-full cursor-pointer ${i === current ? 'w-7 bg-[var(--emerald)]' : 'w-2.5 bg-slate-300'}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default ClientSaySection;