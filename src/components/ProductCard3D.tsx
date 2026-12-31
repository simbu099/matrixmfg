import { ArrowRight } from 'lucide-react';
import { useRef, useState } from 'react';
import type { MouseEvent } from 'react';
import { Link } from 'react-router-dom';
import type { ProductItem } from '../data/siteData';

export default function ProductCard3D({ product }: { product: ProductItem }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 12, ry: px * 12 });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0 });

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMove}
      onMouseLeave={resetTilt}
      style={{
        transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
      }}
      className="group rounded-2xl bg-white border border-slate-100 shadow-md hover:shadow-xl transition-[transform,box-shadow] duration-200 overflow-hidden flex flex-col"
    >
      <div className="h-44 bg-[var(--ice-blue)] overflow-hidden">
        <img
          src={product.image}
          alt={product.title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
      </div>

      <div className="p-5 flex-1 flex flex-col items-center text-center justify-between gap-4">
        <div>
          <h3 className="font-heading font-bold text-base text-[var(--navy)]">
            {product.title}
          </h3>
          <p className="text-xs sm:text-sm text-[var(--ink)]/70 mt-1">{product.subtitle}</p>
        </div>

        <Link
          to={product.to}
          aria-label={`Explore ${product.title}`}
          className="w-9 h-9 rounded-full border border-[var(--navy)]/25 text-[var(--navy)] group-hover:bg-[var(--emerald)] group-hover:border-[var(--emerald)] group-hover:text-white flex items-center justify-center transition-colors"
        >
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>
    </div>
  );
}
