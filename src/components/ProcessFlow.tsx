import { ArrowRight } from 'lucide-react';
import { Fragment } from 'react';
import { Link } from 'react-router-dom';
import { PROCESS_STEPS } from '../data/siteData';

export default function ProcessFlow() {
  return (
    <section className="relative bg-[var(--navy)] text-white py-16 lg:py-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-4 space-y-5">
          <h2 className="font-heading font-bold text-3xl sm:text-4xl leading-tight">
            Our Manufacturing Process
          </h2>
          <p className="text-sm sm:text-base text-white/80 leading-relaxed">
            From raw materials to exceptional products â€” with precision and care.
          </p>
          <Link
            to="/manufacturing"
            className="group inline-flex items-center gap-2 rounded-full bg-[var(--emerald)] hover:bg-[#097344] text-white text-sm font-semibold px-6 py-3 shadow-md transition-colors"
          >
            <span>Discover More</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="lg:col-span-8 flex flex-wrap sm:flex-nowrap items-center justify-between gap-4 sm:gap-2">
          {PROCESS_STEPS.map((item, idx) => (
            <Fragment key={item.title}>
              <div className="group flex flex-col items-center text-center w-[46%] sm:w-auto flex-1">
                <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-full p-1 bg-gradient-to-tr from-[var(--emerald)] to-[var(--fresh-green)] shadow-lg group-hover:shadow-[0_0_28px_rgba(76,212,131,0.55)] transition-shadow duration-300">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-full rounded-full object-cover bg-white"
                  />
                </div>
                <span className="mt-3 font-heading font-semibold text-xs sm:text-sm text-white">
                  {item.title}
                </span>
              </div>

              {idx < PROCESS_STEPS.length - 1 && (
                <ArrowRight
                  aria-hidden="true"
                  className="hidden sm:block w-6 h-6 text-[var(--fresh-green)] shrink-0 -mt-6"
                />
              )}
            </Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
