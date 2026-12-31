import { assetUrl } from '../../utils/assetUrl';
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useQuote } from '../context/QuoteContext';
import { NAV_ITEMS, SITE_INFO } from '../data/siteData';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const { pathname } = useLocation();
  const { openQuote } = useQuote();
  const { t } = useLanguage();
  const labels: Record<string, string> = {
    '/': t.home,
    '/about': t.about,
    '/products': t.products,
    '/manufacturing': t.manufacturing,
    '/quality': t.quality,
    '/sustainability': t.sustainability,
    '/contact': t.contact,
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  return (
    <header
      className={`sticky top-0 z-50 bg-white/95 backdrop-blur-md transition-shadow duration-300 ${
        scrolled ? 'shadow-md border-b border-slate-100' : 'border-b border-slate-100'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-4">
        <Link to="/" className="flex items-center shrink-0" aria-label={SITE_INFO.brand}>
          <img
            src={assetUrl('images/logo.png')}
            alt={`${SITE_INFO.brand} logo`}
            className="h-10 sm:h-11 w-auto object-contain"
          />
        </Link>

        <nav className="hidden xl:flex items-center gap-5" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => {
            const hasChildren = Boolean(item.children?.length);
            return (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => hasChildren && setOpenDropdown(item.label)}
                onMouseLeave={() => hasChildren && setOpenDropdown(null)}
              >
                <NavLink
                  to={item.to}
                  className={({ isActive }) =>
                    `relative inline-flex items-center gap-1 py-2 text-sm font-medium whitespace-nowrap transition-colors after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-0.5 after:bg-[var(--emerald)] after:transition-all after:duration-300 ${
                      isActive
                        ? 'text-[var(--emerald)] after:w-full'
                        : 'text-[var(--navy)] hover:text-[var(--emerald)] after:w-0 hover:after:w-full'
                    }`
                  }
                >
                  <span>{labels[item.to]}</span>
                  {hasChildren && <ChevronDown className="w-3.5 h-3.5" />}
                </NavLink>

                {hasChildren && openDropdown === item.label && (
                  <div className="absolute left-0 top-full pt-1 w-56">
                    <div className="bg-white rounded-xl shadow-xl border border-slate-100 py-2">
                      {item.children!.map((child) => (
                        <Link
                          key={child.label}
                          to={child.to}
                          className="block px-4 py-2 text-sm text-[var(--ink)] hover:bg-[var(--ice-blue)] hover:text-[var(--emerald)] transition-colors"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        <div className="hidden xl:flex items-center shrink-0">
          <button
            type="button"
            onClick={() => openQuote('quote')}
            className="group inline-flex items-center gap-2 rounded-full bg-[var(--emerald)] hover:bg-[#097344] text-white text-sm font-semibold px-5 py-2.5 shadow-sm whitespace-nowrap transition-all cursor-pointer"
          >
            <span>{t.bookQuote}</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
          className="xl:hidden p-2 rounded-lg text-[var(--navy)] hover:bg-[var(--ice-blue)] cursor-pointer"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="xl:hidden bg-white border-t border-slate-100 px-4 py-4 space-y-2 shadow-lg">
          {NAV_ITEMS.map((item) => (
            <div key={item.label} className="border-b border-slate-100 last:border-none pb-2">
              <Link to={item.to} className="block py-1.5 text-sm font-semibold text-[var(--navy)]">
                {labels[item.to]}
              </Link>
              {item.children && (
                <div className="pl-4 space-y-1 mt-1">
                  {item.children.map((child) => (
                    <Link
                      key={child.label}
                      to={child.to}
                      className="block py-1 text-xs text-[var(--ink)]/80 hover:text-[var(--emerald)]"
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              openQuote('quote');
            }}
            className="mt-3 w-full inline-flex items-center justify-center gap-2 rounded-full bg-[var(--emerald)] text-white text-sm font-semibold px-5 py-2.5 cursor-pointer"
          >
            <span>{t.bookQuote}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </header>
  );
}

