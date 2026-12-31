import { assetUrl } from '../../utils/assetUrl';
import { ArrowRight, Cpu, Leaf, ShieldCheck, Users } from 'lucide-react';
import { Link } from 'react-router-dom';

const HIGHLIGHTS = [
  {
    title: 'Advanced Technology',
    icon: Cpu,
  },
  {
    title: 'Eco-Friendly Manufacturing',
    icon: Leaf,
  },
  {
    title: 'Quality Assurance',
    icon: ShieldCheck,
  },
  {
    title: 'Expert Team',
    icon: Users,
  },
];

export default function AboutSection() {
  return (
    <section className="relative pt-10 pb-8 lg:pt-12 lg:pb-10 bg-white overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-28 top-12 w-96 h-96 rounded-full bg-[var(--ice-blue)] blur-3xl opacity-80"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        <div className="lg:col-span-5 relative">
          <div className="relative rounded-3xl overflow-hidden shadow-xl border border-slate-100 bg-[var(--ice-blue)]">
            <img
              src={assetUrl('images/about-building.png')}
              alt="MatrixMFG industrial facility building"
              loading="lazy"
              className="w-full h-80 sm:h-96 object-cover transition-transform duration-700 hover:scale-105"
            />
          </div>

          <div className="absolute -bottom-5 -right-2 sm:right-4 w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-[var(--navy)] border-4 border-[var(--emerald)] text-white shadow-2xl flex flex-col items-center justify-center text-center p-2 rotate-[-6deg] hover:rotate-0 transition-transform duration-300">
            <span className="font-heading font-extrabold text-2xl sm:text-3xl leading-none text-[var(--fresh-green)]">
              25+
            </span>
            <span className="text-[10px] sm:text-[11px] font-semibold leading-tight mt-1">
              Years of Excellence
            </span>
          </div>
        </div>

        <div className="lg:col-span-4 space-y-5">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--emerald)]">
            <span className="w-6 h-0.5 bg-[var(--emerald)] rounded-full" />
            <span>About MatrixMFG</span>
          </div>

          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-[var(--navy)] leading-tight">
            Building Excellence in Manufacturing
          </h2>

          <p className="text-sm sm:text-base text-[var(--ink)]/80 leading-relaxed">
            We are a leading manufacturing company committed to delivering innovative, high-quality
            products with advanced technology and sustainable solutions.
          </p>

          <div className="pt-1">
            <Link
              to="/about"
              className="group inline-flex items-center gap-2 rounded-full bg-[var(--navy)] hover:bg-[var(--industrial-blue)] text-white text-sm font-semibold px-6 py-3 shadow-sm transition-colors"
            >
              <span>Learn More</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>

        <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3.5">
          {HIGHLIGHTS.map(({ title, icon: Icon }) => (
            <div
              key={title}
              className="flex items-center gap-3.5 rounded-2xl bg-[var(--ice-blue)] border border-[#d6e8f7] px-4 py-3.5 shadow-sm hover:-translate-y-0.5 hover:shadow-md transition-all"
            >
              <div className="w-10 h-10 rounded-xl bg-white text-[var(--emerald)] flex items-center justify-center shrink-0 shadow-xs">
                <Icon className="w-5 h-5" />
              </div>
              <span className="font-heading font-semibold text-sm text-[var(--navy)]">
                {title}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

