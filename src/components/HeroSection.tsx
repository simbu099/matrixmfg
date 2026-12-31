import { assetUrl } from '../../utils/assetUrl';
import { ArrowRight, CalendarCheck, Play, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useQuote } from '../context/QuoteContext';
import HeroThreeScene from './HeroThreeScene';

export default function HeroSection() {
  const { openQuote } = useQuote();
  const { t } = useLanguage();

  return (
    <section className="relative overflow-hidden bg-[var(--navy)] text-white min-h-[440px] lg:min-h-[500px] flex items-center">
      <img
        src={assetUrl('images/hero-factory.png')}
        alt="MatrixMFG automated manufacturing facility"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#062B4F]/95 via-[#062B4F]/80 to-[#062B4F]/45"
      />

      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12 lg:py-16 grid grid-cols-1 lg:grid-cols-12 items-center gap-8">
        <div className="lg:col-span-8 space-y-5">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/12 border border-white/20 px-3.5 py-1 text-xs font-medium text-[var(--fresh-green)]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{t.heroBadge}</span>
          </div>

          <h1 className="font-heading font-bold text-3xl sm:text-5xl leading-[1.12]">
            {t.heroTitlePrefix}{' '}
            <span className="text-[var(--fresh-green)]">{t.heroTitleHighlight}</span>
          </h1>

          <p className="text-sm sm:text-base text-white/85 max-w-xl">
            {t.heroSubtitle}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => openQuote('quote')}
              className="inline-flex items-center gap-2 rounded-full bg-[var(--emerald)] hover:bg-[#097344] text-white font-semibold text-sm px-6 py-3 cursor-pointer"
            >
              <CalendarCheck className="w-4 h-4" />
              <span>{t.bookNow}</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <Link
              to="/products"
              className="inline-flex items-center gap-2 rounded-full bg-white/14 hover:bg-white/22 border border-white/25 text-white font-medium text-sm px-5 py-3"
            >
              <span>{t.exploreProducts}</span>
            </Link>

            <Link
              to="/manufacturing#factory-3d"
              className="inline-flex items-center gap-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white font-medium text-sm px-4 py-2.5"
            >
              <Play className="w-3.5 h-3.5" />
              <span>{t.view3d}</span>
            </Link>
          </div>
        </div>

        <div className="hidden lg:flex lg:col-span-4 justify-end">
          <HeroThreeScene />
        </div>
      </div>
    </section>
  );
}

