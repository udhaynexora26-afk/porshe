import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowDown,
  ArrowRight,
  Camera,
  ChevronDown,
  ChevronUp,
  RotateCw,
  Sliders,
  Sun,
} from 'lucide-react';
import { SupercarCanvas } from './SupercarCanvas';
import {
  CALIPER_OPTIONS,
  CAMERA_PRESETS,
  LIGHTING_MOODS,
  PAINT_COLORS,
  type CaliperOption,
  type CameraPresetId,
  type LightingMoodId,
  type PaintFinish,
  type PaintId,
  type WrapOption,
} from '../utils/vantrexLogic';

gsap.registerPlugin(ScrollTrigger);

const HERO_QUICK_CARDS = [
  {
    id: 'ceramic',
    title: 'Ceramic Coating',
    subtitle: 'Long-Lasting Gloss & Protection',
    image: '/src/assets/images/ceramic_coating_droplets_1796443020245.jpg',
  },
  {
    id: 'correction',
    title: 'Paint Correction',
    subtitle: 'Flawless Finish, Always',
    image: '/src/assets/images/paint_correction_after_1796443021111.jpg',
  },
  {
    id: 'wraps',
    title: 'Custom Wraps',
    subtitle: 'Express Your Style',
    image: '/src/assets/images/custom_wraps_chameleon_1796443022758.jpg',
  },
  {
    id: 'process',
    title: 'Detailing Process',
    subtitle: 'Precision in Every Detail',
    image: '/src/assets/images/detailing_process_wheel_1796443022730.jpg',
  },
];

interface AutomotiveStageTrackProps {
  selectedPaint: PaintFinish;
  activeWrap: WrapOption | null;
  onSelectPaint: (id: PaintId) => void;
  onClearWrap: () => void;
  onNavigate: (sectionId: string) => void;
}

export function AutomotiveStageTrack({
  selectedPaint,
  activeWrap,
  onSelectPaint,
  onClearWrap,
  onNavigate,
}: AutomotiveStageTrackProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [cameraPreset, setCameraPreset] = useState<CameraPresetId>('hero');
  const [lightingMood, setLightingMood] = useState<LightingMoodId>('studio-crimson');
  const [caliper, setCaliper] = useState<CaliperOption>(CALIPER_OPTIONS[0]);
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [scrollControlActive, setScrollControlActive] = useState<boolean>(true);
  const [autoRotate, setAutoRotate] = useState<boolean>(false);
  const [dockCollapsed, setDockCollapsed] = useState<boolean>(false);
  const [stageInView, setStageInView] = useState<boolean>(true);

  // Keep fixed 3D stage active only while Sections 01-03 intersect the viewport
  useEffect(() => {
    const trackEl = trackRef.current;
    if (!trackEl) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setStageInView(entry.isIntersecting);
        }
      },
      { threshold: 0, rootMargin: '120px 0px 120px 0px' },
    );

    observer.observe(trackEl);
    return () => observer.disconnect();
  }, []);

  // GSAP ScrollTrigger drives smooth 3D camera movement across Hero -> Experience -> Customizer
  useEffect(() => {
    const trackEl = trackRef.current;
    if (!trackEl) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: trackEl,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.4,
        onUpdate: (self) => {
          setScrollProgress(Number(self.progress.toFixed(4)));
        },
      });
    }, trackRef);

    return () => {
      ctx.revert();
    };
  }, []);

  const handleSelectCameraPreset = (presetId: CameraPresetId) => {
    setScrollControlActive(false);
    setCameraPreset(presetId);
  };

  const handleToggleScrollSync = () => {
    setScrollControlActive((prev) => !prev);
  };

  const handleUserOrbitStart = () => {
    setScrollControlActive(false);
    setAutoRotate(false);
  };

  const activePresetObj = CAMERA_PRESETS.find((c) => c.id === cameraPreset) ?? CAMERA_PRESETS[0];

  return (
    <div ref={trackRef} className="pointer-events-none relative">
      {/* Persistent Full-Viewport Fixed 3D Stage (covered smoothly by Sections 04-10 below) */}
      <div
        className={`fixed inset-0 z-0 h-screen w-full overflow-hidden transition-opacity duration-200 ${
          stageInView ? 'pointer-events-auto visible opacity-100' : 'pointer-events-none invisible opacity-0'
        }`}
      >
        <SupercarCanvas
          paint={selectedPaint}
          activeWrap={activeWrap}
          caliperHex={caliper.hex}
          cameraPreset={cameraPreset}
          lightingMood={lightingMood}
          scrollProgress={scrollProgress}
          scrollControlActive={scrollControlActive}
          autoRotate={autoRotate}
          onUserOrbitStart={handleUserOrbitStart}
        />

        {/* Desktop editorial left vignette so hero typography maintains >= 7:1 contrast without dimming mobile 3D view */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 hidden w-[44%] bg-gradient-to-r from-[#06070A]/86 via-[#06070A]/36 to-transparent lg:block"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#06070A] via-[#06070A]/35 to-transparent"
        />
      </div>

      {/* Scroll-Layered Content Overlays (pointer-events-none wrapper so users can orbit the 3D car freely) */}
      <div className="pointer-events-none relative z-10">
        {/* ================================================================ */}
        {/* SECTION 01: CINEMATIC HERO                                       */}
        {/* ================================================================ */}
        <section
          id="hero"
          className="mx-auto flex min-h-screen max-w-[1380px] flex-col justify-between px-5 pt-24 pb-6 sm:px-8"
        >
          {/* Main Hero Editorial Copy (Left Flank, leaving Center-Right 3D Car Dominant) */}
          <div className="my-auto max-w-xl py-6">
            <p className="text-xs font-medium tracking-[0.26em] text-slate-300 uppercase">
              Premium Automotive Experience
            </p>
            <h1 className="mt-3 font-display text-6xl font-extrabold italic leading-[0.92] tracking-tight text-white sm:text-7xl lg:text-[5.25rem]">
              DRIVE THE{' '}
              <span className="block text-[#E11D2B]">EXTRAORDINARY</span>
            </h1>
            <p className="mt-4 max-w-md text-base leading-relaxed text-slate-300">
              Luxury Detailing. Ultimate Protection. Timeless Shine.
            </p>

            <div className="pointer-events-auto mt-7 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('experience')}
                className="inline-flex min-h-[46px] items-center gap-3 whitespace-nowrap rounded-full border border-white/25 bg-[#0C0E14]/95 px-6 py-2.5 text-xs font-semibold tracking-[0.14em] text-white uppercase transition-colors hover:border-[#E11D2B] hover:bg-[#E11D2B]"
              >
                <span>Explore Experience</span>
                <span className="flex h-6 w-6 items-center justify-center rounded-full border border-white/30">
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('customization')}
                className="inline-flex min-h-[46px] items-center gap-2 whitespace-nowrap rounded-full border border-white/15 bg-[#0A0C12]/85 px-5 py-2.5 text-xs font-medium text-slate-300 transition-colors hover:border-white/35 hover:text-white"
              >
                <span>Customize 3D Paint</span>
              </button>
            </div>

            <div className="pointer-events-auto mt-6 hidden items-center gap-3 sm:flex">
              <button
                type="button"
                onClick={() => onNavigate('experience')}
                className="inline-flex items-center gap-2.5 text-xs text-slate-400 transition-colors hover:text-white"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/20">
                  <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <span>Scroll to Discover · Drag Car to Orbit 360°</span>
              </button>
            </div>

            {/* Hero Quick Color Swatch Bar (inspired directly by attached reference image) */}
            <div className="pointer-events-auto mt-7 max-w-md rounded-2xl border border-white/15 bg-[#0A0C12]/92 p-4">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-medium tracking-[0.12em] text-slate-300 uppercase">
                  Choose Your Color
                </span>
                <span
                  data-testid="hero-active-color-name"
                  className="font-semibold text-white"
                >
                  {activeWrap ? `${activeWrap.name} (Wrap)` : selectedPaint.name}
                </span>
              </div>
              <div className="mt-3 flex items-center gap-3">
                {PAINT_COLORS.map((color) => {
                  const isActive = !activeWrap && selectedPaint.id === color.id;
                  return (
                    <button
                      key={color.id}
                      type="button"
                      aria-label={`Select ${color.name} paint`}
                      aria-pressed={isActive}
                      onClick={() => onSelectPaint(color.id)}
                      className={`group relative flex h-10 w-10 items-center justify-center rounded-full transition-transform duration-150 hover:scale-110 ${
                        isActive ? 'ring-2 ring-[#E11D2B] ring-offset-2 ring-offset-[#0A0C12]' : ''
                      }`}
                    >
                      <span
                        className="h-8 w-8 rounded-full border border-white/25"
                        style={{
                          background: `radial-gradient(circle at 30% 30%, ${color.swatchHighlight}, ${color.hex} 72%)`,
                        }}
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Hero Bottom 5-Card Quick-Access Strip (matching the reference image dock) */}
          <div className="pointer-events-auto grid grid-cols-2 gap-3 pt-4 md:grid-cols-5">
            {HERO_QUICK_CARDS.map((card) => (
              <button
                key={card.id}
                type="button"
                onClick={() => onNavigate(card.id)}
                className="group relative h-28 overflow-hidden rounded-xl border border-white/12 bg-[#0B0D13] text-left transition-colors hover:border-white/35 sm:h-32"
              >
                <img
                  src={card.image}
                  alt={card.title}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover opacity-75 transition-transform duration-300 group-hover:scale-105 group-hover:opacity-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#06070A] via-[#06070A]/45 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-3.5">
                  <p className="font-display text-lg font-bold tracking-wide text-white uppercase">
                    {card.title}
                  </p>
                  <p className="truncate text-[11px] text-slate-300">{card.subtitle}</p>
                </div>
              </button>
            ))}

            {/* 5th Card: Pricing Quick Jump */}
            <button
              type="button"
              onClick={() => onNavigate('pricing')}
              className="group relative col-span-2 flex h-28 flex-col justify-between overflow-hidden rounded-xl border border-[#E11D2B]/40 bg-gradient-to-br from-[#141720] via-[#0D1017] to-[#1a0b0f] p-4 text-left transition-colors hover:border-[#E11D2B] md:col-span-1 sm:h-32"
            >
              <div>
                <p className="font-display text-xl font-bold tracking-wide text-white uppercase">
                  Pricing
                </p>
                <p className="mt-0.5 text-xs text-slate-300">
                  Premium Packages for Every Ride
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E11D2B] group-hover:text-white">
                <span>View Plans</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </button>
          </div>
        </section>

        {/* ================================================================ */}
        {/* SECTION 02: THE AUTOMOTIVE EXPERIENCE (Interactive 360° Studio)  */}
        {/* ================================================================ */}
        <section
          id="experience"
          className="mx-auto flex min-h-screen max-w-[1380px] flex-col justify-between px-5 pt-24 pb-8 sm:px-8"
        >
          {/* Unobstructed Top Header */}
          <div className="max-w-lg">
            <p className="text-xs font-medium tracking-[0.2em] text-[#E11D2B] uppercase">
              02. The Automotive Experience
            </p>
            <h2 className="mt-2 font-display text-5xl font-bold italic leading-[0.95] text-white sm:text-6xl">
              Sculpted from <span className="text-[#C8D0DC]">every angle.</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              Drag directly on the 3D sports car to orbit 360°, or command studio cameras and lighting moods below.
            </p>
          </div>

          {/* Unified Collapsible Bottom Control Dock (Zero Viewport Occlusion) */}
          <div className="pointer-events-auto mx-auto w-full max-w-4xl">
            <div className="flex justify-center">
              <button
                type="button"
                onClick={() => setDockCollapsed((c) => !c)}
                className="inline-flex items-center gap-1.5 rounded-t-xl border border-b-0 border-white/15 bg-[#0A0C12]/94 px-4 py-1.5 text-xs font-medium text-slate-300 hover:text-white"
              >
                {dockCollapsed ? (
                  <>
                    <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Show Studio Controls</span>
                  </>
                ) : (
                  <>
                    <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Hide Controls</span>
                  </>
                )}
              </button>
            </div>

            {!dockCollapsed && (
              <div className="rounded-2xl border border-white/15 bg-[#0A0C12]/94 p-4 sm:p-5">
                <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                  {/* Camera Angle Presets */}
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="mr-1 inline-flex items-center gap-1.5 text-xs font-medium text-slate-400">
                      <Camera className="h-3.5 w-3.5 text-[#E11D2B]" aria-hidden="true" />
                      <span>Angles</span>
                    </span>
                    {CAMERA_PRESETS.map((preset) => {
                      const active = !scrollControlActive && cameraPreset === preset.id;
                      return (
                        <button
                          key={preset.id}
                          type="button"
                          onClick={() => handleSelectCameraPreset(preset.id)}
                          aria-pressed={active}
                          className={`whitespace-nowrap rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                            active
                              ? 'border-[#E11D2B] bg-[#E11D2B] text-white'
                              : 'border-white/10 bg-[#12151E] text-slate-300 hover:border-white/30 hover:text-white'
                          }`}
                        >
                          {preset.label}
                        </button>
                      );
                    })}
                  </div>

                  {/* Lighting & Motion Toggles */}
                  <div className="flex flex-wrap items-center gap-2 border-t border-white/10 pt-3 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-4">
                    <span className="mr-1 inline-flex items-center gap-1 text-xs font-medium text-slate-400">
                      <Sun className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
                      <span>Light</span>
                    </span>
                    {LIGHTING_MOODS.map((mood) => {
                      const active = lightingMood === mood.id;
                      return (
                        <button
                          key={mood.id}
                          type="button"
                          onClick={() => setLightingMood(mood.id)}
                          aria-pressed={active}
                          className={`whitespace-nowrap rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors ${
                            active
                              ? 'border-white/40 bg-white text-[#06070A]'
                              : 'border-white/10 bg-[#12151E] text-slate-300 hover:border-white/30'
                          }`}
                        >
                          {mood.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Active Camera Caption + Scroll-Cam / Turntable Toggles */}
                <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-3 text-xs text-slate-400">
                  <p>
                    <span className="font-semibold text-slate-200">
                      {scrollControlActive ? 'Cinematic Scroll Camera' : activePresetObj.label}:
                    </span>{' '}
                    {scrollControlActive
                      ? `Scroll progress ${Math.round(scrollProgress * 100)}% — gliding smoothly around the vehicle.`
                      : activePresetObj.caption}
                  </p>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handleToggleScrollSync}
                      aria-pressed={scrollControlActive}
                      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                        scrollControlActive
                          ? 'border-[#2563EB] bg-[#2563EB]/20 text-white'
                          : 'border-white/10 bg-[#12151E] text-slate-300 hover:text-white'
                      }`}
                    >
                      <Sliders className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{scrollControlActive ? 'Scroll Cam On' : 'Resume Scroll Cam'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setScrollControlActive(false);
                        setAutoRotate((r) => !r);
                      }}
                      aria-pressed={autoRotate}
                      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                        autoRotate
                          ? 'border-[#E11D2B] bg-[#E11D2B]/20 text-white'
                          : 'border-white/10 bg-[#12151E] text-slate-300 hover:text-white'
                      }`}
                    >
                      <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{autoRotate ? 'Spinning' : 'Turntable'}</span>
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* ================================================================ */}
        {/* SECTION 03: INTERACTIVE 3D COLOR CUSTOMIZATION STUDIO            */}
        {/* ================================================================ */}
        <section
          id="customization"
          className="mx-auto flex min-h-screen max-w-[1380px] flex-col justify-between px-5 pt-24 pb-10 sm:px-8"
        >
          {/* Top-Left Spec Header */}
          <div className="max-w-lg">
            <p className="text-xs font-medium tracking-[0.2em] text-[#E11D2B] uppercase">
              03. Color Customization
            </p>
            <h2 className="mt-2 font-display text-5xl font-bold italic leading-[0.95] text-white sm:text-6xl">
              Real-time <span className="text-[#E11D2B]">paint studio.</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              Select any signature factory finish below to update the 3D vehicle&apos;s physically based metallic clearcoat, specular reflections, and caliper accents in real time.
            </p>
          </div>

          {/* Bottom Full Interactive Color & Material Customizer Deck */}
          <div className="pointer-events-auto mx-auto w-full max-w-5xl rounded-2xl border border-white/15 bg-[#0A0C12]/94 p-5 sm:p-6">
            <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-4 sm:flex-row sm:items-end">
              <div>
                <p className="font-mono-tabular text-xs text-slate-400">
                  {activeWrap
                    ? `Custom Wrap Override · ${activeWrap.finish}`
                    : `${selectedPaint.code} · ${selectedPaint.finishType}`}
                </p>
                <h3
                  data-testid="customizer-active-paint"
                  className="mt-1 font-display text-3xl font-bold italic text-white"
                >
                  {activeWrap ? activeWrap.name : selectedPaint.name}
                </h3>
                <p className="mt-1 text-xs text-slate-400">
                  {activeWrap ? activeWrap.description : selectedPaint.description}
                </p>
              </div>

              {/* Live PBR Material Properties Readout */}
              <div className="flex flex-wrap items-center gap-6">
                <div>
                  <p className="text-[11px] text-slate-400">Metalness</p>
                  <p className="font-mono-tabular text-sm font-semibold text-white">
                    {Math.round((activeWrap ? activeWrap.metalness : selectedPaint.metalness) * 100)}%
                  </p>
                </div>
                <div>
                  <p className="text-[11px] text-slate-400">Clearcoat</p>
                  <p className="font-mono-tabular text-sm font-semibold text-white">
                    {Math.round((activeWrap ? activeWrap.clearcoat : selectedPaint.clearcoat) * 100)}%
                  </p>
                </div>
                <div>
                  <p className="text-[11px] text-slate-400">Gloss Smoothness</p>
                  <p className="font-mono-tabular text-sm font-semibold text-white">
                    {Math.round((1 - (activeWrap ? activeWrap.roughness : selectedPaint.roughness)) * 100)}%
                  </p>
                </div>

                {activeWrap && (
                  <button
                    type="button"
                    onClick={onClearWrap}
                    className="rounded-lg border border-[#E11D2B]/60 bg-[#E11D2B]/15 px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#E11D2B]/30"
                  >
                    Return to Factory Paint
                  </button>
                )}
              </div>
            </div>

            {/* 6 Mandatory Paint Swatches Grid */}
            <div
              role="radiogroup"
              aria-label="3D Car Paint Colors"
              className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6"
            >
              {PAINT_COLORS.map((color) => {
                const isSelected = !activeWrap && selectedPaint.id === color.id;
                return (
                  <button
                    key={color.id}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => onSelectPaint(color.id)}
                    className={`flex items-center gap-3 rounded-xl border p-3 text-left transition-colors ${
                      isSelected
                        ? 'border-[#E11D2B] bg-[#161925] text-white'
                        : 'border-white/10 bg-[#10131B] text-slate-300 hover:border-white/30 hover:text-white'
                    }`}
                  >
                    <span
                      className="h-8 w-8 shrink-0 rounded-full border border-white/25"
                      style={{
                        background: `radial-gradient(circle at 30% 30%, ${color.swatchHighlight}, ${color.hex} 72%)`,
                      }}
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <p className="truncate text-xs font-semibold text-white">{color.name}</p>
                      <p className="font-mono-tabular text-[11px] text-slate-400">{color.code}</p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Caliper Finish Bar + Action */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="text-xs font-medium text-slate-400">Brake Caliper Accent:</span>
                {CALIPER_OPTIONS.map((opt) => {
                  const active = caliper.id === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setCaliper(opt)}
                      aria-pressed={active}
                      className={`inline-flex items-center gap-2 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors ${
                        active
                          ? 'border-white/40 bg-white/10 text-white'
                          : 'border-white/10 bg-[#10131B] text-slate-400 hover:text-white'
                      }`}
                    >
                      <span
                        className="h-3 w-3 rounded-full"
                        style={{ backgroundColor: opt.hex }}
                        aria-hidden="true"
                      />
                      <span>{opt.name}</span>
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => onNavigate('booking')}
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-[#E11D2B] px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#c81623]"
              >
                <span>Reserve This Specification</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
