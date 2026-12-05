/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Navbar, Footer } from './components/NavbarAndFooter';
import { AutomotiveStageTrack } from './components/AutomotiveStageTrack';
import { CeramicAndCorrection } from './components/CeramicAndCorrection';
import { WrapsAndProcess } from './components/WrapsAndProcess';
import { PricingAndBooking } from './components/PricingAndBooking';
import {
  getPaintById,
  type PaintId,
  type WrapOption,
} from './utils/vantrexLogic';

gsap.registerPlugin(ScrollTrigger);

const SECTION_IDS = [
  'hero',
  'experience',
  'customization',
  'ceramic',
  'correction',
  'wraps',
  'process',
  'pricing',
  'booking',
];

export default function App() {
  const [selectedPaintId, setSelectedPaintId] = useState<PaintId>('racing-red');
  const [activeWrap, setActiveWrap] = useState<WrapOption | null>(null);
  const [selectedPackageId, setSelectedPackageId] = useState<string>('paint-correction-pro');
  const [activeSection, setActiveSection] = useState<string>('hero');

  const selectedPaint = getPaintById(selectedPaintId);

  // Smooth inertial scrolling via Lenis + GSAP ScrollTrigger sync (skipped on reduced motion / touch)
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    if (prefersReducedMotion || isTouch) return;

    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
      wheelMultiplier: 0.95,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const rafTick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(rafTick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(rafTick);
      lenis.destroy();
    };
  }, []);

  // Track active nav section via IntersectionObserver
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-35% 0px -50% 0px', threshold: 0.05 },
    );

    for (const id of SECTION_IDS) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  const handleNavigate = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectPaint = (id: PaintId) => {
    setActiveWrap(null);
    setSelectedPaintId(id);
  };

  const handleApplyWrapTo3D = (wrap: WrapOption) => {
    setSelectedPaintId(wrap.linkedPaintId);
    setActiveWrap(wrap);
    handleNavigate('customization');
  };

  const handleBookService = (packageId: string) => {
    setSelectedPackageId(packageId);
    handleNavigate('booking');
  };

  return (
    <div className="min-h-screen text-slate-100">
      <Navbar activeSection={activeSection} onNavigate={handleNavigate} />

      <main>
        {/* Sections 01 (Hero), 02 (Experience), 03 (Color Customization) */}
        <AutomotiveStageTrack
          selectedPaint={selectedPaint}
          activeWrap={activeWrap}
          onSelectPaint={handleSelectPaint}
          onClearWrap={() => setActiveWrap(null)}
          onNavigate={handleNavigate}
        />

        {/* Opaque z-20 curtain smoothly rising over the fixed 3D stage for Sections 04-10 */}
        <div className="relative z-20 bg-[#06070A]">
          {/* Sections 04 (Ceramic Coating) & 05 (Paint Correction Slider) */}
          <CeramicAndCorrection onBookService={handleBookService} />

          {/* Sections 06 (Custom Wraps) & 07 (Detailing Process) */}
          <WrapsAndProcess
            activeWrap={activeWrap}
            onApplyWrapTo3D={handleApplyWrapTo3D}
            onBookWrap={() => handleBookService('ceramic-flagship')}
          />

          {/* Sections 08 (Editable Pricing) & 09 (Book an Experience) */}
          <PricingAndBooking
            selectedPackageId={selectedPackageId}
            onSelectPackageId={setSelectedPackageId}
            activePaintName={activeWrap ? `${activeWrap.name} Wrap` : selectedPaint.name}
          />

          {/* Section 10: Premium Footer */}
          <Footer onNavigate={handleNavigate} />
        </div>
      </main>
    </div>
  );
}
