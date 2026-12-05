import { useState } from 'react';
import { ArrowRight, Check, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import {
  DETAILING_STAGES,
  WRAP_OPTIONS,
  formatCurrency,
  type WrapOption,
} from '../utils/vantrexLogic';

const WRAP_HERO_IMAGE = '/src/assets/images/custom_wraps_chameleon_1796443022758.jpg';
const STAGE_IMAGES: Record<'mud' | 'foam' | 'polish' | 'gloss', string> = {
  mud: '/src/assets/images/detailing_process_wheel_1796443022730.jpg',
  foam: '/src/assets/images/detailing_process_foam_1796443022459.jpg',
  polish: '/src/assets/images/paint_correction_after_1796443021111.jpg',
  gloss: '/src/assets/images/ceramic_coating_droplets_1796443020245.jpg',
};

interface WrapsAndProcessProps {
  activeWrap: WrapOption | null;
  onApplyWrapTo3D: (wrap: WrapOption) => void;
  onBookWrap: () => void;
}

export function WrapsAndProcess({
  activeWrap,
  onApplyWrapTo3D,
  onBookWrap,
}: WrapsAndProcessProps) {
  const [selectedWrap, setSelectedWrap] = useState<WrapOption>(activeWrap ?? WRAP_OPTIONS[0]);
  const [stageIndex, setStageIndex] = useState<number>(1);

  const currentStage = DETAILING_STAGES[stageIndex];

  const handleSelectWrap = (wrap: WrapOption) => {
    setSelectedWrap(wrap);
  };

  return (
    <>
      {/* SECTION 06: CUSTOM WRAPS */}
      <section
        id="wraps"
        className="relative border-t border-white/10 bg-[#06070A] py-24 sm:py-32"
      >
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <div className="grid items-stretch gap-10 lg:grid-cols-12">
            {/* Left Selector Column (inspired by reference video "Pick your wrap.") */}
            <div className="flex flex-col justify-between lg:col-span-5">
              <div>
                <p className="text-xs font-medium tracking-[0.2em] text-[#2563EB] uppercase">
                  06. Custom Wraps
                </p>
                <h2 className="mt-3 font-display text-5xl font-bold italic leading-[0.98] tracking-tight text-white sm:text-6xl">
                  Pick your <span className="text-[#C8D0DC]">wrap.</span>
                </h2>
                <p className="mt-4 text-base leading-relaxed text-slate-300">
                  Seamless edge-tucked cast vinyl and colored paint protection films. Every seam is wrapped inward for an OEM factory finish that reverses cleanly whenever you choose.
                </p>

                {/* Wrap Finish Swatch List */}
                <div className="mt-7 space-y-2.5" role="radiogroup" aria-label="Custom vehicle wraps">
                  {WRAP_OPTIONS.map((wrap) => {
                    const isSelected = selectedWrap.id === wrap.id;
                    return (
                      <button
                        key={wrap.id}
                        type="button"
                        role="radio"
                        aria-checked={isSelected}
                        onClick={() => handleSelectWrap(wrap)}
                        className={`flex w-full items-center justify-between gap-4 rounded-xl border px-4 py-3.5 text-left transition-colors ${
                          isSelected
                            ? 'border-white/40 bg-[#131722] text-white'
                            : 'border-white/10 bg-[#0B0D13] text-slate-300 hover:border-white/25'
                        }`}
                      >
                        <div className="flex items-center gap-3.5">
                          <span
                            className="h-7 w-7 shrink-0 rounded-full border border-white/25"
                            style={{
                              background: `linear-gradient(135deg, ${wrap.swatchHex} 0%, ${wrap.secondaryHex} 100%)`,
                            }}
                            aria-hidden="true"
                          />
                          <div>
                            <p className="text-sm font-semibold text-white">{wrap.name}</p>
                            <p className="text-xs text-slate-400">
                              {wrap.finish} · {wrap.thicknessMil}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="font-mono-tabular text-sm font-semibold text-slate-200">
                            {formatCurrency(wrap.price)}
                          </span>
                          {isSelected && (
                            <Check className="h-4 w-4 text-[#E11D2B]" aria-hidden="true" />
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Active Wrap Estimate & 3D Studio Sync */}
              <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
                <div>
                  <p className="text-xs text-slate-400">Full Wrap Estimate · {selectedWrap.warranty} Warranty</p>
                  <p
                    data-testid="wrap-price-estimate"
                    className="mt-0.5 font-mono-tabular text-3xl font-semibold text-white"
                  >
                    {formatCurrency(selectedWrap.price)}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onApplyWrapTo3D(selectedWrap)}
                    className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-[#E11D2B] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#c81623]"
                  >
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Preview on 3D Car</span>
                  </button>
                  <button
                    type="button"
                    onClick={onBookWrap}
                    className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-white/20 px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:border-white/40 hover:bg-white/5"
                  >
                    <span>Book Wrap</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>

            {/* Right Visual Showcase with Live Swatch Aura */}
            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0D1017] lg:col-span-7">
              <img
                src={WRAP_HERO_IMAGE}
                alt="Luxury sports car finished in iridescent custom wrap inside dark studio"
                referrerPolicy="no-referrer"
                className="h-full min-h-[380px] w-full object-cover"
              />
              {/* Subtle tint wash reflecting chosen wrap finish */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 mix-blend-color transition-colors duration-300"
                style={{
                  backgroundColor: selectedWrap.swatchHex,
                  opacity: selectedWrap.id === 'chameleon-violet' ? 0.08 : 0.35,
                }}
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#06070A]/92 via-[#06070A]/25 to-transparent" />

              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <div className="max-w-lg">
                    <p className="text-xs font-medium text-slate-300">
                      {selectedWrap.finish} · {selectedWrap.thicknessMil} Film Gauge
                    </p>
                    <h3 className="mt-1 font-display text-3xl font-bold italic tracking-wide text-white sm:text-4xl">
                      {selectedWrap.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">
                      {selectedWrap.description}
                    </p>
                  </div>
                  <div className="rounded-xl border border-white/15 bg-[#06070A]/90 px-4 py-3 text-right">
                    <p className="text-xs text-slate-400">Self-Healing Coat</p>
                    <p className="mt-0.5 font-mono-tabular text-sm font-semibold text-white">
                      {selectedWrap.warranty} Guaranteed
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 07: DETAILING PROCESS ("Filthy to Flawless.") */}
      <section
        id="process"
        className="relative border-t border-white/10 bg-[#090B10] py-24 sm:py-32"
      >
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-[0.2em] text-[#E11D2B] uppercase">
                07. Detailing Process
              </p>
              <h2 className="mt-3 font-display text-5xl font-bold italic leading-[0.98] tracking-tight text-white sm:text-6xl">
                Filthy to <span className="text-[#E11D2B]">flawless.</span>
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-300">
                Step through our four-stage climate-controlled detailing protocol—from touchless fallout stripping to infrared-cured ceramic sealing.
              </p>
            </div>

            {/* Stage Progress Meter (matching reference video progress readout) */}
            <div className="flex items-center gap-6">
              <div>
                <p className="text-xs text-slate-400">Restoration Progress</p>
                <p
                  data-testid="process-progress-value"
                  className="font-mono-tabular text-4xl font-semibold text-white"
                >
                  {currentStage.progressPercent}%
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Previous detailing stage"
                  disabled={stageIndex === 0}
                  onClick={() => setStageIndex((i) => Math.max(0, i - 1))}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#0D1017] text-white transition-colors hover:border-white/35 disabled:cursor-not-allowed disabled:opacity-35"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  aria-label="Next detailing stage"
                  disabled={stageIndex === DETAILING_STAGES.length - 1}
                  onClick={() => setStageIndex((i) => Math.min(DETAILING_STAGES.length - 1, i + 1))}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#0D1017] text-white transition-colors hover:border-white/35 disabled:cursor-not-allowed disabled:opacity-35"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>

          {/* Interactive 4-Step Progress Bar Navigation */}
          <div className="mt-10 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {DETAILING_STAGES.map((stage, idx) => {
              const active = idx === stageIndex;
              const completed = idx < stageIndex;
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => setStageIndex(idx)}
                  aria-current={active ? 'step' : undefined}
                  className={`flex flex-col rounded-xl border p-4 text-left transition-colors ${
                    active
                      ? 'border-[#E11D2B] bg-[#131620]'
                      : 'border-white/10 bg-[#0D1017] hover:border-white/25'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono-tabular font-semibold text-[#E11D2B]">
                      {stage.step}
                    </span>
                    <span className="font-mono-tabular text-slate-400">
                      {stage.progressPercent}%
                    </span>
                  </div>
                  <p className="mt-2 text-sm font-semibold text-white">{stage.title}</p>
                  <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full bg-[#E11D2B] transition-all duration-300"
                      style={{ width: active || completed ? '100%' : '0%' }}
                    />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Stage Visual Showcase */}
          <div className="mt-8 grid items-stretch gap-8 lg:grid-cols-12">
            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#06070A] lg:col-span-7">
              <img
                src={STAGE_IMAGES[currentStage.visualTone]}
                alt={currentStage.title}
                referrerPolicy="no-referrer"
                className="h-full min-h-[340px] w-full object-cover transition-opacity duration-300"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#06070A]/85 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between text-xs text-slate-300">
                <span>Stage {currentStage.step} of 04</span>
                <span>Estimated Bay Time: {currentStage.duration}</span>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0D1017] p-7 sm:p-9 lg:col-span-5">
              <div>
                <p className="font-mono-tabular text-xs font-medium text-[#E11D2B]">
                  Stage {currentStage.step} · {currentStage.duration}
                </p>
                <h3 className="mt-2 font-display text-3xl font-bold italic text-white sm:text-4xl">
                  {currentStage.title}
                </h3>
                <p className="mt-2 text-sm font-medium text-slate-200">
                  {currentStage.subtitle}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-slate-400">
                  {currentStage.detail}
                </p>

                <div className="mt-6 border-t border-white/10 pt-5">
                  <p className="text-xs text-slate-500">Chemistry &amp; Instrumentation</p>
                  <p className="mt-1 text-sm font-medium text-slate-200">
                    {currentStage.chemistry}
                  </p>
                </div>
              </div>

              <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-5 text-xs text-slate-400">
                <span>0-PPM Deionized Studio Water</span>
                <span>Climate Controlled 68°F</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
