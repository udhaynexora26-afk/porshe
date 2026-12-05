import { useRef, useState } from 'react';
import { ArrowRight, Droplets, Layers, MoveHorizontal, Shield } from 'lucide-react';
import { calculateCorrectionMetrics } from '../utils/vantrexLogic';

const CERAMIC_IMAGE = '/src/assets/images/ceramic_coating_droplets_1796443020245.jpg';
const CORRECTION_BEFORE_IMAGE = '/src/assets/images/paint_correction_before_1796443020655.jpg';
const CORRECTION_AFTER_IMAGE = '/src/assets/images/paint_correction_after_1796443021111.jpg';

const COATING_LAYERS = [
  {
    id: 'topcoat',
    label: 'Hydrophobic Topcoat',
    contactAngle: '112°',
    hardness: '9H+',
    thickness: '1.2 µm',
    summary:
      'Ultra-low surface tension forces rainwater, road grime, and mineral deposits into tight spheres that sheet off effortlessly at highway speeds.',
  },
  {
    id: 'matrix',
    label: 'SiO2 Structural Matrix',
    contactAngle: '104°',
    hardness: '9H',
    thickness: '2.4 µm',
    summary:
      'Cross-linked silicon dioxide crystalline armor shields factory clearcoat from UV oxidation, acid rain etching, and fine wash marring.',
  },
  {
    id: 'primer',
    label: 'Covalent Bond Primer',
    contactAngle: '96°',
    hardness: '7H',
    thickness: '0.6 µm',
    summary:
      'Fuses directly into thermally prepped clearcoat pores under short-wave infrared curing lamps for five full years of delamination-free gloss.',
  },
];

interface CeramicAndCorrectionProps {
  onBookService: (packageId: string) => void;
}

export function CeramicAndCorrection({ onBookService }: CeramicAndCorrectionProps) {
  const [activeLayerId, setActiveLayerId] = useState<string>('topcoat');
  const [sliderValue, setSliderValue] = useState<number>(54);
  const [dragging, setDragging] = useState(false);
  const sliderBoxRef = useRef<HTMLDivElement | null>(null);

  const activeLayer = COATING_LAYERS.find((l) => l.id === activeLayerId) ?? COATING_LAYERS[0];
  const metrics = calculateCorrectionMetrics(sliderValue);

  const updateSliderFromClientX = (clientX: number) => {
    const box = sliderBoxRef.current;
    if (!box) return;
    const rect = box.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSliderValue(Math.max(0, Math.min(100, Math.round(pct))));
  };

  return (
    <>
      {/* SECTION 04: CERAMIC COATING */}
      <section
        id="ceramic"
        className="relative border-t border-white/10 bg-[#07080C] py-24 sm:py-32"
      >
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <div className="grid items-stretch gap-10 lg:grid-cols-12">
            {/* Editorial Copy + Interactive Layer Spec */}
            <div className="flex flex-col justify-between lg:col-span-5">
              <div>
                <p className="text-xs font-medium tracking-[0.2em] text-[#E11D2B] uppercase">
                  04. Ceramic Coating
                </p>
                <h2 className="mt-3 font-display text-5xl font-bold italic leading-[0.98] tracking-tight text-white sm:text-6xl">
                  Water can&apos;t <span className="text-[#E11D2B]">stick.</span>
                </h2>
                <p className="mt-5 text-base leading-relaxed text-slate-300">
                  Our infrared-baked 9H ceramic shield transforms factory clearcoat into an optically dense glass barrier. Rain, brake dust, and UV radiation bead off before they ever bond to your paint.
                </p>

                {/* Quantitative Proof Metrics */}
                <div className="mt-8 grid grid-cols-3 gap-4 border-y border-white/10 py-6">
                  <div>
                    <p className="font-mono-tabular text-2xl font-semibold text-white sm:text-3xl">
                      {activeLayer.hardness}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">Pencil Hardness</p>
                  </div>
                  <div>
                    <p className="font-mono-tabular text-2xl font-semibold text-white sm:text-3xl">
                      5 yr
                    </p>
                    <p className="mt-1 text-xs text-slate-400">Studio Warranty</p>
                  </div>
                  <div>
                    <p className="font-mono-tabular text-2xl font-semibold text-white sm:text-3xl">
                      {activeLayer.contactAngle}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">Contact Angle</p>
                  </div>
                </div>

                {/* Interactive Coating Architecture Tabs */}
                <div className="mt-7">
                  <div className="flex items-center gap-2 text-xs font-medium text-slate-400">
                    <Layers className="h-3.5 w-3.5 text-[#E11D2B]" aria-hidden="true" />
                    <span>Inspect Nano-Ceramic Layer Architecture</span>
                  </div>
                  <div
                    role="tablist"
                    aria-label="Ceramic coating layers"
                    className="mt-3 flex flex-wrap gap-2"
                  >
                    {COATING_LAYERS.map((layer) => {
                      const selected = layer.id === activeLayerId;
                      return (
                        <button
                          key={layer.id}
                          role="tab"
                          type="button"
                          aria-selected={selected}
                          onClick={() => setActiveLayerId(layer.id)}
                          className={`whitespace-nowrap shrink-0 rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors ${
                            selected
                              ? 'border-[#E11D2B] bg-[#E11D2B]/15 text-white'
                              : 'border-white/10 bg-[#0D1017] text-slate-400 hover:border-white/25 hover:text-white'
                          }`}
                        >
                          {layer.label}
                        </button>
                      );
                    })}
                  </div>
                  <div className="mt-4 rounded-xl border border-white/10 bg-[#0D1017] p-4">
                    <div className="flex items-center justify-between text-xs text-slate-400">
                      <span className="font-semibold text-slate-200">{activeLayer.label}</span>
                      <span className="font-mono-tabular text-[#C8D0DC]">
                        Film Depth {activeLayer.thickness}
                      </span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">
                      {activeLayer.summary}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8">
                <button
                  type="button"
                  onClick={() => onBookService('ceramic-flagship')}
                  className="inline-flex items-center gap-2.5 whitespace-nowrap rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#06070A] transition-colors hover:bg-slate-200"
                >
                  <span>Reserve 9H Ceramic Coating</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* High-Fidelity Hydrophobic Macro Showcase */}
            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0D1017] lg:col-span-7">
              <img
                src={CERAMIC_IMAGE}
                alt="Macro view of spherical water droplets beading on racing red ceramic coated paint"
                referrerPolicy="no-referrer"
                className="h-full min-h-[360px] w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#06070A]/90 via-[#06070A]/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-4 p-6 sm:p-8">
                <div>
                  <div className="flex items-center gap-2 text-xs text-slate-300">
                    <Droplets className="h-4 w-4 text-[#E11D2B]" aria-hidden="true" />
                    <span>Hydrophobic Contact Telemetry</span>
                    <span aria-hidden="true">·</span>
                    <span>Hex-LED Verified</span>
                  </div>
                  <p className="mt-1.5 font-display text-2xl font-bold tracking-wide text-white sm:text-3xl">
                    CRYSTAL LIQUID SHEETING
                  </p>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-300">
                  <Shield className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
                  <span>UV &amp; Chemical Resistant</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 05: PAINT CORRECTION — INTERACTIVE BEFORE & AFTER SLIDER */}
      <section
        id="correction"
        className="relative border-t border-white/10 bg-[#0A0C12] py-24 sm:py-32"
      >
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-[0.2em] text-[#E11D2B] uppercase">
                05. Paint Correction
              </p>
              <h2 className="mt-3 font-display text-5xl font-bold italic leading-[0.98] tracking-tight text-white sm:text-6xl">
                Erase every <span className="text-[#E11D2B]">swirl.</span>
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-300">
                Drag across the hood inspection panel to watch rotary multi-stage compounding eliminate cobweb swirls and restore razor-sharp hexagonal studio reflections.
              </p>
            </div>

            {/* Live Dynamic Swirl Count Telemetry (from reference video) */}
            <div className="flex items-end gap-8 rounded-xl border border-white/10 bg-[#0D1017] px-6 py-4">
              <div>
                <p className="text-xs text-slate-400">Swirl Count</p>
                <p
                  data-testid="swirl-count-value"
                  className="mt-0.5 font-mono-tabular text-3xl font-semibold text-white sm:text-4xl"
                >
                  {metrics.swirlCount.toLocaleString('en-US')}
                </p>
              </div>
              <div className="h-10 w-px bg-white/10" aria-hidden="true" />
              <div>
                <p className="text-xs text-slate-400">Gloss Clarity</p>
                <p className="mt-0.5 font-mono-tabular text-3xl font-semibold text-[#E11D2B] sm:text-4xl">
                  {metrics.glossClarityPercent}%
                </p>
              </div>
            </div>
          </div>

          {/* Interactive Comparison Frame */}
          <div className="mt-10">
            <div
              ref={sliderBoxRef}
              onPointerDown={(e) => {
                setDragging(true);
                e.currentTarget.setPointerCapture(e.pointerId);
                updateSliderFromClientX(e.clientX);
              }}
              onPointerMove={(e) => {
                if (dragging) updateSliderFromClientX(e.clientX);
              }}
              onPointerUp={() => setDragging(false)}
              onPointerCancel={() => setDragging(false)}
              className="relative aspect-[16/9] max-h-[620px] w-full select-none overflow-hidden rounded-2xl border border-white/15 bg-[#06070A] cursor-ew-resize"
            >
              {/* Base Layer: BEFORE (Swirled, Hazy Paint) */}
              <img
                src={CORRECTION_BEFORE_IMAGE}
                alt="Before paint correction showing circular swirl marks and hazy red clearcoat"
                referrerPolicy="no-referrer"
                draggable={false}
                className="absolute inset-0 h-full w-full object-cover"
              />

              {/* Revealed Layer: AFTER (Flawless Mirror Gloss) clipped by sliderValue */}
              <div
                className="absolute inset-0 overflow-hidden"
                style={{ clipPath: `inset(0 ${100 - sliderValue}% 0 0)` }}
              >
                <img
                  src={CORRECTION_AFTER_IMAGE}
                  alt="After paint correction showing flawless mirror gloss and sharp hex LED reflections"
                  referrerPolicy="no-referrer"
                  draggable={false}
                  className="h-full w-full object-cover"
                />
              </div>

              {/* Labels */}
              <div className="pointer-events-none absolute top-5 left-5 rounded-md bg-[#06070A]/85 px-3 py-1.5 text-xs font-semibold tracking-wider text-white uppercase">
                After · Corrected Mirror
              </div>
              <div className="pointer-events-none absolute top-5 right-5 rounded-md bg-[#06070A]/85 px-3 py-1.5 text-xs font-semibold tracking-wider text-slate-300 uppercase">
                Before · Micro-Swirls
              </div>

              {/* Vertical Divider Handle */}
              <div
                className="pointer-events-none absolute inset-y-0 z-10 w-[2px] bg-white shadow-[0_0_20px_rgba(255,255,255,0.65)]"
                style={{ left: `${sliderValue}%` }}
              >
                <div className="absolute top-1/2 left-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-[#06070A] text-white shadow-xl">
                  <MoveHorizontal className="h-5 w-5" aria-hidden="true" />
                </div>
              </div>

              {/* Bottom Status Scrim */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-[#06070A]/90 to-transparent px-6 py-4 text-xs text-slate-300">
                <span>Surface Assessment: {metrics.reflectionScore}</span>
                <span className="font-mono-tabular">Corrected Area: {metrics.sliderPercent}%</span>
              </div>
            </div>

            {/* Accessible Precision Range Control + Quick Presets */}
            <div className="mt-5 flex flex-col items-stretch justify-between gap-4 sm:flex-row sm:items-center">
              <div className="flex flex-1 items-center gap-4">
                <label
                  htmlFor="paint-correction-range"
                  className="whitespace-nowrap text-xs font-medium text-slate-400"
                >
                  Inspect Comparison
                </label>
                <input
                  id="paint-correction-range"
                  type="range"
                  min={0}
                  max={100}
                  value={sliderValue}
                  onChange={(e) => setSliderValue(Number(e.target.value))}
                  aria-label="Paint correction before and after slider"
                  className="h-2 flex-1 cursor-pointer appearance-none rounded-full bg-white/15 accent-[#E11D2B]"
                />
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSliderValue(15)}
                  className="whitespace-nowrap rounded-lg border border-white/10 bg-[#0D1017] px-3.5 py-2 text-xs font-medium text-slate-300 hover:border-white/25 hover:text-white"
                >
                  Raw Swirls
                </button>
                <button
                  type="button"
                  onClick={() => setSliderValue(50)}
                  className="whitespace-nowrap rounded-lg border border-white/10 bg-[#0D1017] px-3.5 py-2 text-xs font-medium text-slate-300 hover:border-white/25 hover:text-white"
                >
                  50 / 50 Split
                </button>
                <button
                  type="button"
                  onClick={() => setSliderValue(100)}
                  className="whitespace-nowrap rounded-lg border border-[#E11D2B]/50 bg-[#E11D2B]/15 px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#E11D2B]/25"
                >
                  100% Corrected
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
