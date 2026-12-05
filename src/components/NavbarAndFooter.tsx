import { useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { VantrexMark } from './VantrexLogo';

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

const NAV_ITEMS = [
  { id: 'experience', label: 'Experience' },
  { id: 'customization', label: 'Customization' },
  { id: 'ceramic', label: 'Services' },
  { id: 'process', label: 'Process' },
  { id: 'pricing', label: 'Pricing' },
];

export function Navbar({ activeSection, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (id: string) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#06070A]/94">
      <div className="mx-auto flex h-16 max-w-[1380px] items-center justify-between gap-8 px-5 sm:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('hero');
          }}
          className="flex shrink-0 items-center gap-2.5 whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E11D2B]"
        >
          <VantrexMark className="h-6 w-7" />
          <span className="font-display text-2xl font-bold tracking-[0.18em] text-white">
            VANTREX
          </span>
        </a>

        {/* Zone 2: Five clean single-line navigation links */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-7 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.id);
                }}
                className={`relative whitespace-nowrap shrink-0 py-1 text-sm font-medium transition-colors duration-150 ${
                  isActive ? 'text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-1 h-[2px] bg-[#E11D2B] transition-transform duration-200 ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Drawer Toggle */}
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={() => handleLinkClick('booking')}
            className="hidden items-center gap-2 whitespace-nowrap shrink-0 rounded-full border border-white/15 bg-[#E11D2B] px-5 py-2 text-xs font-semibold tracking-wide text-white transition-colors duration-150 hover:bg-[#c81623] sm:inline-flex"
          >
            <span>Book Now</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-[#0D0F14] text-slate-200 hover:border-white/30 md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="border-t border-white/10 bg-[#080A0F] px-5 py-5 md:hidden"
        >
          <div className="flex flex-col gap-2">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.id);
                }}
                className="flex min-h-[44px] items-center justify-between rounded-lg px-3 text-base font-medium text-slate-200 hover:bg-white/5 hover:text-white"
              >
                <span>{item.label}</span>
                <ArrowRight className="h-4 w-4 text-slate-500" aria-hidden="true" />
              </a>
            ))}
            <button
              type="button"
              onClick={() => handleLinkClick('booking')}
              className="mt-2 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#E11D2B] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#c81623]"
            >
              <span>Book an Experience</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="border-t border-white/10 bg-[#050608] text-slate-400">
      <div className="mx-auto max-w-[1320px] px-5 py-16 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <a
              href="#hero"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('hero');
              }}
              className="inline-flex items-center gap-3"
            >
              <VantrexMark className="h-7 w-8" />
              <span className="font-display text-3xl font-bold tracking-[0.2em] text-white">
                VANTREX
              </span>
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              Luxury automotive detailing, multi-stage optical paint correction, 9H infrared-cured ceramic protection, and bespoke color studio.
            </p>
            <p className="mt-4 text-xs text-slate-500">
              Independent automotive portfolio concept · Miami Design District
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            <div>
              <h3 className="text-xs font-semibold tracking-[0.14em] text-slate-200 uppercase">
                Studio
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('experience')}
                    className="transition-colors hover:text-white"
                  >
                    3D Vehicle Experience
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('customization')}
                    className="transition-colors hover:text-white"
                  >
                    Color Customizer
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('ceramic')}
                    className="transition-colors hover:text-white"
                  >
                    9H Ceramic Coating
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('correction')}
                    className="transition-colors hover:text-white"
                  >
                    Paint Correction
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold tracking-[0.14em] text-slate-200 uppercase">
                Services
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('wraps')}
                    className="transition-colors hover:text-white"
                  >
                    Custom Vinyl Wraps
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('process')}
                    className="transition-colors hover:text-white"
                  >
                    Detailing Process
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('pricing')}
                    className="transition-colors hover:text-white"
                  >
                    Packages &amp; Pricing
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('booking')}
                    className="transition-colors hover:text-white"
                  >
                    Reserve Bay
                  </button>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3 className="text-xs font-semibold tracking-[0.14em] text-slate-200 uppercase">
                Concierge
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li className="text-slate-300">3940 NE 2nd Ave, Suite 104</li>
                <li>Miami, FL 33137</li>
                <li className="font-mono-tabular text-slate-300">+1 (305) 555-0192</li>
                <li>concierge@vantrexstudio.com</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} VANTREX Luxury Automotive Detailing. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a
              href="#booking"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('booking');
              }}
              className="transition-colors hover:text-white"
            >
              Instagram
            </a>
            <a
              href="#booking"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('booking');
              }}
              className="transition-colors hover:text-white"
            >
              YouTube
            </a>
            <a
              href="#booking"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('booking');
              }}
              className="transition-colors hover:text-white"
            >
              X / Studio
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
