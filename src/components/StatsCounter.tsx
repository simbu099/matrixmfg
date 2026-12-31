import { useEffect, useRef, useState } from 'react';

interface StatItem {
  label: string;
  value: number;
  suffix?: string;
}

const STATS: StatItem[] = [
  { label: 'Industrial Clients', value: 500, suffix: '+' },
  { label: 'On-Time Dispatch', value: 99, suffix: '%' },
  { label: 'SKUs Fabricated', value: 1000, suffix: '+' },
  { label: 'Years Experience', value: 25, suffix: '+' },
];

export default function StatsCounter() {
  const ref = useRef<HTMLDivElement>(null);
  const [started, setStarted] = useState(false);
  const [counts, setCounts] = useState<number[]>(STATS.map(() => 0));

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;

    const duration = 1200;
    const startTime = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCounts(STATS.map((s) => Math.round(s.value * eased)));
      if (progress < 1) rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [started]);

  return (
    <section ref={ref} className="py-10 bg-[var(--ice-blue)] border-y border-[#d6e8f7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-4 gap-6">
        {STATS.map((stat, i) => (
          <div key={stat.label} className="rounded-2xl bg-white p-5 border border-slate-100 shadow-xs">
            <div className="font-heading font-extrabold text-3xl text-[var(--navy)]">
              {counts[i]}
              <span className="text-[var(--emerald)]">{stat.suffix ?? ''}</span>
            </div>
            <p className="text-xs sm:text-sm text-[var(--ink)]/75 mt-1">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
