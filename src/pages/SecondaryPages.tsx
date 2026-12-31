import { assetUrl } from '../../utils/assetUrl';
import { ArrowRight, CheckCircle2, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import ContactSection from '../components/ContactSection';
import HeroThreeScene from '../components/HeroThreeScene';
import Layout from '../components/Layout';
import ProcessFlow from '../components/ProcessFlow';
import { PROCESS_STEPS, PRODUCTS, SITE_INFO } from '../data/siteData';

function PageBanner({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <section className="bg-[var(--navy)] text-white py-14 lg:py-16 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-2">
        <p className="text-xs font-semibold uppercase tracking-wider text-[var(--fresh-green)]">
          {SITE_INFO.brand} â€” {SITE_INFO.tagline}
        </p>
        <h1 className="font-heading font-bold text-3xl sm:text-5xl">{title}</h1>
        <p className="text-sm sm:text-base text-white/80 max-w-2xl">{subtitle}</p>
      </div>
    </section>
  );
}

export function AboutPage() {
  const milestones = [
    { year: '2001', text: 'Founded in Chennai with a single polymer molding line.' },
    { year: '2010', text: 'Expanded into precision CNC metal components and tooling.' },
    { year: '2019', text: 'Adopted closed-loop recycling and solar-assisted shifts.' },
    { year: '2026', text: 'Serving 500+ industrial buyers across domestic and export lanes.' },
  ];

  return (
    <Layout>
      <>
        <PageBanner
          title="About MatrixMFG"
          subtitle="25+ years of disciplined industrial manufacturing, leadership accountability, and scalable production."
        />
        <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-4">
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-[var(--navy)]">
              Vision, Mission &amp; Leadership
            </h2>
            <p className="text-sm sm:text-base text-[var(--ink)]/80 leading-relaxed">
              Our vision is to be a dependable manufacturing partner for global procurement teams.
              Our mission is to pair repeatable engineering with measurable sustainability targets.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="rounded-2xl bg-[var(--ice-blue)] p-5 border border-[#d6e8f7]">
                <h3 className="font-heading font-semibold text-sm text-[var(--navy)]">Vision</h3>
                <p className="text-xs text-[var(--ink)]/75 mt-1">
                  Smart, low-waste factory operations across every product line.
                </p>
              </div>
              <div className="rounded-2xl bg-[var(--ice-blue)] p-5 border border-[#d6e8f7]">
                <h3 className="font-heading font-semibold text-sm text-[var(--navy)]">Mission</h3>
                <p className="text-xs text-[var(--ink)]/75 mt-1">
                  Zero-surprise lead times, documented tolerances, and responsive support.
                </p>
              </div>
            </div>
          </div>
          <div className="lg:col-span-6">
            <img
              src={assetUrl('images/about-building.png')}
              alt="MatrixMFG headquarters and plant"
              className="rounded-3xl shadow-lg w-full h-80 object-cover"
            />
          </div>
        </section>

        <section className="py-14 bg-[var(--ice-blue)]/70">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-heading font-bold text-2xl text-[var(--navy)] mb-8">
              25+ Years Timeline
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {milestones.map((m) => (
                <div key={m.year} className="rounded-2xl bg-white p-5 border border-slate-100 shadow-xs">
                  <span className="font-heading font-extrabold text-xl text-[var(--emerald)]">
                    {m.year}
                  </span>
                  <p className="text-sm text-[var(--ink)]/80 mt-2">{m.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </>
    </Layout>
  );
}

export function ProductsPage() {
  return (
    <Layout>
      <>
        <PageBanner
          title="Our Products"
          subtitle="Plastic products, metal components, industrial assemblies, and custom OEM fabrication."
        />
        <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {PRODUCTS.map((item) => (
            <article
              key={item.id}
              id={item.id}
              className="scroll-mt-28 rounded-3xl bg-[var(--ice-blue)]/60 border border-[#d6e8f7] p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-center"
            >
              <img
                src={item.image}
                alt={item.title}
                className="md:col-span-4 w-full h-52 object-cover rounded-2xl shadow-sm"
              />
              <div className="md:col-span-8 space-y-3">
                <span className="text-xs font-semibold uppercase tracking-wider text-[var(--emerald)]">
                  {item.subtitle}
                </span>
                <h2 className="font-heading font-bold text-2xl text-[var(--navy)]">{item.title}</h2>
                <p className="text-sm sm:text-base text-[var(--ink)]/80">{item.spec}</p>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--emerald)] hover:bg-[#097344] text-white text-sm font-semibold px-5 py-2.5"
                >
                  <span>Get a Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </article>
          ))}
        </section>
      </>
    </Layout>
  );
}

export function ManufacturingPage() {
  return (
    <Layout>
      <>
        <PageBanner
          title="Manufacturing & 3D View"
          subtitle="Detailed process stages, production capacity, and interactive Three.js factory accent."
        />
        <div id="process" className="scroll-mt-24">
          <ProcessFlow />
        </div>
        <section id="capacity" className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-4">
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-[var(--navy)]">
              Machinery &amp; Production Capacity
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {PROCESS_STEPS.map((step) => (
                <div key={step.step} className="rounded-2xl border border-slate-200 p-5 bg-white">
                  <span className="text-xs font-bold text-[var(--emerald)]">STAGE {step.step}</span>
                  <h3 className="font-heading font-semibold text-base text-[var(--navy)] mt-1">
                    {step.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--ink)]/75 mt-1">{step.summary}</p>
                </div>
              ))}
            </div>
          </div>
          <div
            id="factory-3d"
            className="lg:col-span-5 rounded-3xl bg-[var(--navy)] text-white p-8 flex flex-col items-center text-center"
          >
            <HeroThreeScene />
            <h3 className="font-heading font-semibold text-lg mt-2">Interactive 3D Assembly Core</h3>
            <p className="text-xs text-white/75 mt-1">
              Move your pointer across desktop viewports to inspect parallax response.
            </p>
          </div>
        </section>
      </>
    </Layout>
  );
}

export function QualityPage() {
  const checks = [
    'Incoming raw material spectroscopy and resin melt-flow verification',
    'In-process CMM dimensional checks and SPC trend tracking',
    'Batch-level tensile, thermal, and surface-finish sign-off',
    'Pre-dispatch export packaging and COA documentation',
  ];

  return (
    <Layout>
      <>
        <PageBanner
          title="Quality Assurance"
          subtitle="Multi-stage inspection gates and repeatable testing methods before every shipment."
        />
        <section className="py-16 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="rounded-3xl bg-[var(--ice-blue)] border border-[#d6e8f7] p-8 space-y-4">
            <div className="inline-flex items-center gap-2 text-[var(--emerald)] font-semibold text-sm">
              <ShieldCheck className="w-5 h-5" />
              <span>Inspection Stages &amp; Certifications</span>
            </div>
            <ul className="space-y-3">
              {checks.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm sm:text-base text-[var(--navy)]">
                  <CheckCircle2 className="w-5 h-5 text-[var(--emerald)] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </>
    </Layout>
  );
}

export function SustainabilityPage() {
  const targets = [
    { metric: 'Closed-Loop Scrap', detail: 'Regrinding clean polymer runners back into non-critical tooling.' },
    { metric: 'Energy Efficiency', detail: 'Variable-frequency drives and scheduled off-peak machining.' },
    { metric: '2030 Target', detail: 'Increase renewable power share across Chennai operations.' },
  ];

  return (
    <Layout>
      <>
        <PageBanner
          title="Sustainability"
          subtitle="Eco-friendly materials, recycling workflows, energy conservation, and long-term targets."
        />
        <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-5">
            {targets.map((t) => (
              <div key={t.metric} className="rounded-2xl bg-[var(--ice-blue)] p-6 border border-[#d6e8f7]">
                <h2 className="font-heading font-bold text-lg text-[var(--navy)]">{t.metric}</h2>
                <p className="text-sm text-[var(--ink)]/80 mt-2">{t.detail}</p>
              </div>
            ))}
          </div>
          <div className="lg:col-span-5">
            <img
              src={assetUrl('images/eco-globe.png')}
              alt="Sustainable operations globe"
              className="rounded-3xl shadow-lg w-full h-72 object-cover"
            />
          </div>
        </section>
      </>
    </Layout>
  );
}

export function ContactPage() {
  return (
    <Layout>
      <>
        <PageBanner
          title="Contact Us"
          subtitle="Request quotes, share CAD/spec sheets, or schedule a plant review."
        />
        <ContactSection />
        <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
          <div className="rounded-2xl border border-slate-200 p-6">
            <h2 className="font-heading font-semibold text-[var(--navy)]">Working Hours</h2>
            <p className="text-[var(--ink)]/75 mt-2">Mon â€“ Sat: 9:00 AM â€“ 6:30 PM IST</p>
          </div>
          <div className="rounded-2xl border border-slate-200 p-6">
            <h2 className="font-heading font-semibold text-[var(--navy)]">Direct Desk</h2>
            <p className="text-[var(--ink)]/75 mt-2">{SITE_INFO.phone} Â· {SITE_INFO.email}</p>
          </div>
          <div className="rounded-2xl border border-slate-200 p-6">
            <h2 className="font-heading font-semibold text-[var(--navy)]">Plant Location</h2>
            <p className="text-[var(--ink)]/75 mt-2">{SITE_INFO.location}</p>
          </div>
        </section>
      </>
    </Layout>
  );
}

