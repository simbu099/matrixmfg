import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useQuote } from '../context/QuoteContext';
import { PRODUCTS } from '../data/siteData';
import ProductCard3D from './ProductCard3D';

export default function ProductsSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const { openQuote } = useQuote();

  useEffect(() => {
    const el = trackRef.current;
    if (!el || paused) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let rafId = 0;
    let pos = el.scrollLeft;
    const step = () => {
      if (el.scrollWidth > el.clientWidth) {
        pos += 0.7;
        if (pos >= el.scrollWidth / 2) pos = 0;
        el.scrollLeft = pos;
      }
      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [paused]);

  const nudge = (dir: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * 320, behavior: 'smooth' });
  };

  const loopProducts = [...PRODUCTS, ...PRODUCTS];

  return (
    <section className="py-10 lg:py-14 bg-gradient-to-b from-white via-[var(--ice-blue)]/70 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--emerald)]">
              <span className="w-5 h-0.5 bg-[var(--emerald)] rounded-full" />
              <span>Our Products</span>
            </div>
            <h2 className="font-heading font-bold text-2xl sm:text-4xl text-[var(--navy)] mt-1">
              Innovative Products for a Growing World
            </h2>
          </div>

          <div className="flex items-center gap-2 self-start sm:self-auto">
            <button
              type="button"
              onClick={() => nudge(-1)}
              aria-label="Scroll left"
              className="w-9 h-9 rounded-full bg-white border border-slate-200 text-[var(--navy)] hover:border-[var(--emerald)] flex items-center justify-center cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => nudge(1)}
              aria-label="Scroll right"
              className="w-9 h-9 rounded-full bg-white border border-slate-200 text-[var(--navy)] hover:border-[var(--emerald)] flex items-center justify-center cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? 'Resume auto-scroll' : 'Pause auto-scroll'}
              className="inline-flex items-center gap-1.5 rounded-full bg-white border border-slate-200 px-3.5 h-9 text-xs font-semibold text-[var(--navy)] hover:border-[var(--emerald)] cursor-pointer"
            >
              {paused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
              <span>{paused ? 'Resume' : 'Auto'}</span>
            </button>
          </div>
        </div>

        <div
          ref={trackRef}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onTouchStart={() => setPaused(true)}
          onTouchEnd={() => setPaused(false)}
          className="flex gap-5 overflow-x-auto pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {loopProducts.map((product, idx) => (
            <div
              key={`${product.id}-${idx}`}
              className="w-[78vw] sm:w-[46vw] lg:w-[23.5rem] shrink-0 flex flex-col"
            >
              <ProductCard3D product={product} />
              <button
                type="button"
                onClick={() => openQuote(product.id)}
                className="mt-2.5 w-full inline-flex items-center justify-center gap-1.5 rounded-full bg-[var(--navy)] hover:bg-[var(--emerald)] text-white text-xs font-semibold py-2.5 transition-colors cursor-pointer"
              >
                <span>Book {product.title}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
