import { assetUrl } from '../../utils/assetUrl';
import { Mail, MapPin, Phone, ArrowUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SITE_INFO } from '../data/siteData';

function FbIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
      <path d="M13.5 22v-8.2h2.8l.4-3.2h-3.2V8.5c0-.9.3-1.6 1.6-1.6h1.7V4c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.4H7.1v3.2h2.8V22h3.6z" />
    </svg>
  );
}

function InIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
      <path d="M6.9 8.5H3.6V20h3.3V8.5zM5.2 3.8a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8zM20.4 13.1c0-3.2-1.7-4.9-4.2-4.9-1.9 0-2.8 1.1-3.3 1.8V8.5H9.6c0 .9 0 11.5 0 11.5h3.3v-6.4c0-.3 0-.7.1-.9.3-.7.9-1.4 2-1.4 1.4 0 2 1.1 2 2.7V20h3.4v-6.9z" />
    </svg>
  );
}

function YtIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
      <path d="M21.6 7.2a2.9 2.9 0 0 0-2-2.1C17.8 4.6 12 4.6 12 4.6s-5.8 0-7.6.5a2.9 2.9 0 0 0-2 2.1A30.4 30.4 0 0 0 2 12a30.4 30.4 0 0 0 .4 4.8 2.9 2.9 0 0 0 2 2.1c1.8.5 7.6.5 7.6.5s5.8 0 7.6-.5a2.9 2.9 0 0 0 2-2.1A30.4 30.4 0 0 0 22 12a30.4 30.4 0 0 0-.4-4.8zM10 15.1V8.9l5.2 3.1-5.2 3.1z" />
    </svg>
  );
}

function IgIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
      <path d="M7.8 2h8.4A5.8 5.8 0 0 1 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8A5.8 5.8 0 0 1 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2zm0 2A3.8 3.8 0 0 0 4 7.8v8.4A3.8 3.8 0 0 0 7.8 20h8.4a3.8 3.8 0 0 0 3.8-3.8V7.8A3.8 3.8 0 0 0 16.2 4H7.8zm9.6 1.5a1.1 1.1 0 1 1 0 2.2 1.1 1.1 0 0 1 0-2.2zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6z" />
    </svg>
  );
}

const SOCIALS = [
  { label: 'Facebook', href: '#facebook', Icon: FbIcon },
  { label: 'LinkedIn', href: '#linkedin', Icon: InIcon },
  { label: 'YouTube', href: '#youtube', Icon: YtIcon },
  { label: 'Instagram', href: '#instagram', Icon: IgIcon },
];

export default function Footer() {
  return (
    <footer className="bg-[var(--navy)] text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 pb-10 border-b border-white/15">
          <div className="lg:col-span-1 space-y-4">
            <Link to="/" className="inline-flex items-center gap-2">
              <img
                src={assetUrl('images/logo.png')}
                alt={`${SITE_INFO.brand} logo`}
                className="h-12 w-auto object-contain rounded-lg bg-white p-1.5"
              />
            </Link>
            <p className="text-xs text-white/75 leading-relaxed">
              Driving innovation, delivering quality and building a sustainable future.
            </p>
            <div className="flex items-center gap-2.5 pt-1">
              {SOCIALS.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  title={label}
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-[var(--emerald)] text-white flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-sm text-[var(--fresh-green)] mb-3">Quick Links</h3>
            <ul className="space-y-2 text-xs text-white/80">
              <li><Link to="/" className="hover:text-white">Home</Link></li>
              <li><Link to="/about" className="hover:text-white">About Us</Link></li>
              <li><Link to="/products" className="hover:text-white">Products</Link></li>
              <li><Link to="/manufacturing" className="hover:text-white">Manufacturing</Link></li>
              <li><Link to="/quality" className="hover:text-white">Quality</Link></li>
              <li><Link to="/contact" className="hover:text-white">Contact Us</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-sm text-[var(--fresh-green)] mb-3">Our Products</h3>
            <ul className="space-y-2 text-xs text-white/80">
              <li><Link to="/products" className="hover:text-white">Plastic Products</Link></li>
              <li><Link to="/products" className="hover:text-white">Metal Products</Link></li>
              <li><Link to="/products" className="hover:text-white">Industrial Components</Link></li>
              <li><Link to="/products" className="hover:text-white">Custom Fabrication</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-sm text-[var(--fresh-green)] mb-3">Our Commitment</h3>
            <ul className="space-y-2 text-xs text-white/80">
              <li><Link to="/sustainability" className="hover:text-white">Sustainability</Link></li>
              <li><Link to="/manufacturing" className="hover:text-white">Innovation</Link></li>
              <li><Link to="/quality" className="hover:text-white">Quality Assurance</Link></li>
              <li><Link to="/about" className="hover:text-white">Customer Satisfaction</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-sm text-[var(--fresh-green)] mb-3">Contact Us</h3>
            <ul className="space-y-2.5 text-xs text-white/85">
              <li className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[var(--fresh-green)] shrink-0" />
                <span>{SITE_INFO.phone}</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[var(--fresh-green)] shrink-0" />
                <span>{SITE_INFO.email}</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[var(--fresh-green)] shrink-0" />
                <span>{SITE_INFO.location}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-wrap items-center justify-between gap-4 text-xs text-white/70">
          <p>Â© 2026 MatrixMFG. All Rights Reserved.</p>
          <div className="flex items-center gap-4">
            <Link to="/contact" className="hover:text-white">Privacy Policy</Link>
            <span>|</span>
            <Link to="/contact" className="hover:text-white">Terms &amp; Conditions</Link>
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Scroll to top"
        className="fixed bottom-6 right-6 z-40 w-10 h-10 rounded-full bg-[var(--emerald)] hover:bg-[#097344] text-white shadow-lg flex items-center justify-center cursor-pointer transition-transform hover:-translate-y-0.5"
      >
        <ArrowUp className="w-4 h-4" />
      </button>
    </footer>
  );
}

