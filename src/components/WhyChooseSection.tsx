import { assetUrl } from '../../utils/assetUrl';
import { Award, Clock, Headphones, Leaf } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { STATS } from '../data/siteData';

const PILLARS = [
  { label: 'Superior Quality', icon: Award },
  { label: 'Sustainable Solutions', icon: Leaf },
  { label: 'On-Time Delivery', icon: Clock },
  { label: 'Dedicated Support', icon: Headphones },
];

function StatCounter({ target, suffix, active }: { target: number; suffix: string; active: boolean }) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!active) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setValue(target);
      return;
    }

    const durationMs = 1200;
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / durationMs, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(target * eased));
      if (progress < 1) rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [active, target]);

  return (
    <span className="font-heading font-extrabold text-3xl sm:text-4xl text-[var(--navy)]">
      {value}
      {suffix}
    </span>
  );
}

export default function WhyChooseSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="relative py-16 lg:py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-7 space-y-8">
          <div className="space-y-2">
            <h2 className="font-heading font-bold text-3xl sm:text-4xl text-[var(--navy)]">
              Why Choose MatrixMFG?
            </h2>
            <p className="text-sm sm:text-base text-[var(--ink)]/75">
              Your trusted manufacturing partner for sustainable growth.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {PILLARS.map(({ label, icon: Icon }) => (
              <div
                key={label}
                className="group rounded-2xl bg-[var(--ice-blue)] border border-[#d6e8f7] p-4 flex flex-col items-center text-center gap-2.5 shadow-xs hover:shadow-md transition-all"
              >
                <div className="w-11 h-11 rounded-xl bg-white text-[var(--emerald)] flex items-center justify-center shadow-xs transition-transform duration-300 group-hover:scale-110">
                  <Icon className="w-5 h-5" />
                </div>
                <span className="font-heading font-semibold text-xs sm:text-sm text-[var(--navy)]">
                  {label}
                </span>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-3 gap-4 pt-2 border-t border-slate-100">
            {STATS.map((stat) => (
              <div key={stat.label} className="space-y-1">
                <StatCounter target={stat.value} suffix={stat.suffix} active={visible} />
                <p className="text-xs sm:text-sm text-[var(--ink)]/75 font-medium">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 flex justify-center lg:justify-end">
          <div className="relative w-72 sm:w-88 rounded-3xl overflow-hidden shadow-xl border border-emerald-100 animate-[globeFloat_6s_ease-in-out_infinite]">
            <img
              src={assetUrl('images/eco-globe.png')}
              alt="Sustainable global manufacturing globe"
              loading="lazy"
              className="w-full h-72 sm:h-80 object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

