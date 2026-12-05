export type PaintId =
  | 'racing-red'
  | 'electric-blue'
  | 'metallic-silver'
  | 'pearl-white'
  | 'matte-black'
  | 'emerald-green';

export interface PaintFinish {
  id: PaintId;
  name: string;
  code: string;
  finishType: string;
  hex: string;
  swatchHighlight: string;
  accentHex: string;
  metalness: number;
  roughness: number;
  clearcoat: number;
  clearcoatRoughness: number;
  iridescence: number;
  envMapIntensity: number;
  description: string;
}

export const PAINT_COLORS: PaintFinish[] = [
  {
    id: 'racing-red',
    name: 'Racing Red',
    code: 'VR-01',
    finishType: 'Triple-Layer Metallic Clearcoat',
    hex: '#B8041A',
    swatchHighlight: '#FF4D6D',
    accentHex: '#E11D2B',
    metalness: 0.72,
    roughness: 0.14,
    clearcoat: 1.0,
    clearcoatRoughness: 0.04,
    iridescence: 0.06,
    envMapIntensity: 1.45,
    description: 'Deep crimson metallic flake suspended beneath an optical-grade wet clearcoat.',
  },
  {
    id: 'electric-blue',
    name: 'Electric Blue',
    code: 'VB-02',
    finishType: 'Cobalt Liquid Metallic',
    hex: '#003CE0',
    swatchHighlight: '#60A5FA',
    accentHex: '#2563EB',
    metalness: 0.78,
    roughness: 0.14,
    clearcoat: 1.0,
    clearcoatRoughness: 0.04,
    iridescence: 0.18,
    envMapIntensity: 1.55,
    description: 'High-chroma cobalt pigment engineered to amplify sharp studio specular sweeps.',
  },
  {
    id: 'metallic-silver',
    name: 'Metallic Silver',
    code: 'VS-03',
    finishType: 'Liquid Titanium Alloy',
    hex: '#B4BECB',
    swatchHighlight: '#FFFFFF',
    accentHex: '#94A3B8',
    metalness: 0.94,
    roughness: 0.12,
    clearcoat: 0.95,
    clearcoatRoughness: 0.05,
    iridescence: 0.04,
    envMapIntensity: 1.7,
    description: 'Fine-grain liquid aluminum finish with crisp architectural shadow transitions.',
  },
  {
    id: 'pearl-white',
    name: 'Pearl White',
    code: 'VW-04',
    finishType: 'Satin Mineral Pearl',
    hex: '#E4E9F2',
    swatchHighlight: '#FFFFFF',
    accentHex: '#CBD5E1',
    metalness: 0.28,
    roughness: 0.15,
    clearcoat: 1.0,
    clearcoatRoughness: 0.04,
    iridescence: 0.38,
    envMapIntensity: 1.35,
    description: 'Multi-stage mica pearl coat delivering warm silk luster under directional lighting.',
  },
  {
    id: 'matte-black',
    name: 'Matte Black',
    code: 'VK-05',
    finishType: 'Stealth Satin Obsidian',
    hex: '#111319',
    swatchHighlight: '#475569',
    accentHex: '#64748B',
    metalness: 0.42,
    roughness: 0.56,
    clearcoat: 0.12,
    clearcoatRoughness: 0.55,
    iridescence: 0.0,
    envMapIntensity: 0.95,
    description: 'Low-sheen stealth obsidian topcoat that sculpts every aero crease without glare.',
  },
  {
    id: 'emerald-green',
    name: 'Emerald Green',
    code: 'VG-06',
    finishType: 'Deep Motorsport Emerald',
    hex: '#03593D',
    swatchHighlight: '#34D399',
    accentHex: '#10B981',
    metalness: 0.74,
    roughness: 0.15,
    clearcoat: 1.0,
    clearcoatRoughness: 0.05,
    iridescence: 0.16,
    envMapIntensity: 1.48,
    description: 'Rich grand-touring emerald with subtle golden-teal shift across curved fenders.',
  },
];

export type CaliperColorId = 'racing-yellow' | 'crimson-red' | 'acid-blue' | 'titanium-silver';

export interface CaliperOption {
  id: CaliperColorId;
  name: string;
  hex: string;
}

export const CALIPER_OPTIONS: CaliperOption[] = [
  { id: 'racing-yellow', name: 'Track Yellow', hex: '#FACC15' },
  { id: 'crimson-red', name: 'Brembo Crimson', hex: '#E11D2B' },
  { id: 'acid-blue', name: 'Electric Blue', hex: '#2563EB' },
  { id: 'titanium-silver', name: 'Brushed Silver', hex: '#CBD5E1' },
];

export type CameraPresetId = 'hero' | 'profile' | 'front' | 'rear' | 'wheel' | 'overhead';

export interface CameraPreset {
  id: CameraPresetId;
  label: string;
  caption: string;
  position: [number, number, number];
  target: [number, number, number];
  fov: number;
}

export const CAMERA_PRESETS: CameraPreset[] = [
  {
    id: 'hero',
    label: 'Hero 3/4',
    caption: 'Signature studio perspective showcasing sculpted fenders and aero wing.',
    position: [4.25, 1.38, 4.95],
    target: [-0.62, 0.54, 0.25],
    fov: 38,
  },
  {
    id: 'profile',
    label: 'Side Profile',
    caption: 'Low silhouette view highlighting wheelbase proportions and forged rims.',
    position: [0.0, 1.12, 6.25],
    target: [0.0, 0.56, 0.0],
    fov: 35,
  },
  {
    id: 'front',
    label: 'Front Aero',
    caption: 'Quad-LED projector signature, carbon front splitter, and brake cooling ducts.',
    position: [5.45, 1.12, 1.35],
    target: [0.3, 0.52, 0.0],
    fov: 36,
  },
  {
    id: 'rear',
    label: 'Rear GT Wing',
    caption: 'Swan-neck carbon wing, full-width crimson lightbar, and quad diffuser channels.',
    position: [-4.65, 1.62, 3.75],
    target: [-0.25, 0.62, 0.0],
    fov: 38,
  },
  {
    id: 'wheel',
    label: 'Wheel Detail',
    caption: 'Close-up on forged 10-spoke alloy rims, drilled rotors, and painted calipers.',
    position: [2.35, 0.64, 2.52],
    target: [1.42, 0.4, 0.96],
    fov: 34,
  },
  {
    id: 'overhead',
    label: 'Studio Crown',
    caption: 'Elevated architectural view revealing glass canopy taper and roof reflections.',
    position: [2.4, 4.6, 3.4],
    target: [0.0, 0.35, 0.0],
    fov: 40,
  },
];

export type LightingMoodId = 'studio-crimson' | 'hex-pure' | 'midnight-cobalt';

export interface LightingMood {
  id: LightingMoodId;
  label: string;
  keyColor: string;
  rimColor: string;
  archColor: string;
  exposure: number;
}

export const LIGHTING_MOODS: LightingMood[] = [
  {
    id: 'studio-crimson',
    label: 'Crimson Studio',
    keyColor: '#FFF5EB',
    rimColor: '#E11D2B',
    archColor: '#E11D2B',
    exposure: 1.18,
  },
  {
    id: 'hex-pure',
    label: 'Pure Inspection',
    keyColor: '#FFFFFF',
    rimColor: '#CBD5E1',
    archColor: '#E2E8F0',
    exposure: 1.24,
  },
  {
    id: 'midnight-cobalt',
    label: 'Electric Night',
    keyColor: '#E0F2FE',
    rimColor: '#2563EB',
    archColor: '#2563EB',
    exposure: 1.16,
  },
];

export interface WrapOption {
  id: string;
  name: string;
  finish: string;
  swatchHex: string;
  secondaryHex: string;
  linkedPaintId: PaintId;
  overrideHex: string;
  metalness: number;
  roughness: number;
  clearcoat: number;
  iridescence: number;
  price: number;
  thicknessMil: string;
  warranty: string;
  description: string;
}

export const WRAP_OPTIONS: WrapOption[] = [
  {
    id: 'chameleon-violet',
    name: 'Ultraviolet Shift',
    finish: 'Iridescent Satin Chrome',
    swatchHex: '#6D28D9',
    secondaryHex: '#2563EB',
    linkedPaintId: 'electric-blue',
    overrideHex: '#5B21B6',
    metalness: 0.88,
    roughness: 0.16,
    clearcoat: 1.0,
    iridescence: 0.92,
    price: 4200,
    thicknessMil: '4.8 mil',
    warranty: '7 Years',
    description: 'Dual-axis spectral cast vinyl shifting from electric cobalt to royal violet.',
  },
  {
    id: 'candy-crimson',
    name: 'Candy Crimson',
    finish: 'Liquid Gloss Vinyl',
    swatchHex: '#DC2626',
    secondaryHex: '#7F1D1D',
    linkedPaintId: 'racing-red',
    overrideHex: '#C80828',
    metalness: 0.78,
    roughness: 0.12,
    clearcoat: 1.0,
    iridescence: 0.14,
    price: 3400,
    thicknessMil: '4.5 mil',
    warranty: '7 Years',
    description: 'Mirror-depth anodized crimson wrap with self-healing elastomeric top layer.',
  },
  {
    id: 'liquid-silver',
    name: 'Liquid Silver',
    finish: 'Brushed Chrome Metallic',
    swatchHex: '#CBD5E1',
    secondaryHex: '#475569',
    linkedPaintId: 'metallic-silver',
    overrideHex: '#D1D8E3',
    metalness: 0.96,
    roughness: 0.1,
    clearcoat: 1.0,
    iridescence: 0.1,
    price: 3900,
    thicknessMil: '5.0 mil',
    warranty: '6 Years',
    description: 'Mercury-like reflective wrap engineered for seamless deep-recess curves.',
  },
  {
    id: 'stealth-obsidian',
    name: 'Stealth Obsidian',
    finish: 'Matte PPF Color Film',
    swatchHex: '#181A20',
    secondaryHex: '#334155',
    linkedPaintId: 'matte-black',
    overrideHex: '#14161D',
    metalness: 0.45,
    roughness: 0.58,
    clearcoat: 0.1,
    iridescence: 0.0,
    price: 4600,
    thicknessMil: '8.0 mil',
    warranty: '10 Years',
    description: 'Impact-rated stealth satin paint protection film combining armor and drama.',
  },
  {
    id: 'british-emerald',
    name: 'Motorsport Emerald',
    finish: 'Deep Metallic Cast',
    swatchHex: '#047857',
    secondaryHex: '#064E3B',
    linkedPaintId: 'emerald-green',
    overrideHex: '#046C4E',
    metalness: 0.76,
    roughness: 0.16,
    clearcoat: 1.0,
    iridescence: 0.24,
    price: 3650,
    thicknessMil: '4.6 mil',
    warranty: '7 Years',
    description: 'Heritage motorsport green infused with fine metallic flake for nocturnal depth.',
  },
];

export interface DetailingStage {
  id: string;
  step: string;
  title: string;
  subtitle: string;
  progressPercent: number;
  duration: string;
  chemistry: string;
  detail: string;
  visualTone: 'mud' | 'foam' | 'polish' | 'gloss';
}

export const DETAILING_STAGES: DetailingStage[] = [
  {
    id: 'decontaminate',
    step: '01',
    title: 'Iron & Surface Decontamination',
    subtitle: 'Removing embedded brake dust, road film, and organic fallout.',
    progressPercent: 18,
    duration: '1.5 Hours',
    chemistry: 'pH-Neutral Chelating Iron Dissolver',
    detail:
      'Every panel, caliper barrel, and aero channel undergoes touchless citrus pre-soak and iron fallout neutralization before any wash mitt contacts the finish.',
    visualTone: 'mud',
  },
  {
    id: 'snow-foam',
    step: '02',
    title: 'High-Density Snow Foam Bath',
    subtitle: 'Lubricated encapsulation foam lift under studio inspection lights.',
    progressPercent: 46,
    duration: '1.0 Hour',
    chemistry: 'Hyper-Lubricated Alkaline Foam + Deionized Water',
    detail:
      'Dense shaving-cream foam suspends grit away from clearcoat while pure 0-PPM deionized water rinses every emblem, vent, and trim seam spotless.',
    visualTone: 'foam',
  },
  {
    id: 'correction',
    step: '03',
    title: 'Multi-Stage Rotary Paint Correction',
    subtitle: 'Eliminating micro-marring, oxidation, and circular wash swirls.',
    progressPercent: 78,
    duration: '6–10 Hours',
    chemistry: 'Ultrasonic Depth Gauge + Diminishing Micro-Abrasives',
    detail:
      'Panel thickness is mapped in microns before two-stage compounding and jeweling polish restore distortion-free optical reflection across every contour.',
    visualTone: 'polish',
  },
  {
    id: 'ceramic-seal',
    step: '04',
    title: '9H Nano-Ceramic & Infrared Cure',
    subtitle: 'Covalent glass-matrix bonding baked under short-wave IR lamps.',
    progressPercent: 100,
    duration: '4.0 Hours',
    chemistry: 'Dual-Layer SiO2 9H Matrix (112° Contact Angle)',
    detail:
      'Two cross-linked ceramic layers lock in razor-sharp gloss, extreme UV resistance, and effortless hydrophobic sheeting verified under hex-grid LEDs.',
    visualTone: 'gloss',
  },
];

export type VehicleClass = 'coupe' | 'suv' | 'track';

export interface PricingPackage {
  id: string;
  name: string;
  tagline: string;
  basePrice: number;
  duration: string;
  featured?: boolean;
  deliverables: string[];
}

export const INITIAL_PRICING_PACKAGES: PricingPackage[] = [
  {
    id: 'essential-concours',
    name: 'Studio Wash & Shield',
    tagline: 'Precision maintenance detail with 6-month SiO2 sealant.',
    basePrice: 349,
    duration: '3 Hours',
    deliverables: [
      'Two-stage touchless snow foam & deionized rinse',
      'Wheel barrel, rotor hat & caliper decontamination',
      'Interior leather steam clean & matte UV conditioning',
      'Hydrophobic SiO2 topper across paint and glass',
    ],
  },
  {
    id: 'paint-correction-pro',
    name: '2-Stage Paint Correction',
    tagline: 'Up to 95% swirl and defect removal for liquid mirror clarity.',
    basePrice: 949,
    duration: '1–2 Days',
    featured: true,
    deliverables: [
      'Full decontamination bath & fine-grade clay bar prep',
      'Ultrasonic paint depth mapping across all panels',
      'Compound cut + jeweling polish under hex inspection LEDs',
      'Carnauba-polymer mirror glaze & trim restoration',
    ],
  },
  {
    id: 'ceramic-flagship',
    name: 'Vantrex 9H Ceramic Flagship',
    tagline: 'Complete correction plus infrared-cured 5-year ceramic armor.',
    basePrice: 1799,
    duration: '3 Days',
    deliverables: [
      'Multi-stage paint correction for zero-swirl perfection',
      'Dual-layer 9H SiO2 ceramic coating (body, trim, wheels)',
      'Hydrophobic windshield & panoramic glass coating',
      'Short-wave IR curing & 5-year certified digital warranty',
    ],
  },
];

export const VEHICLE_CLASS_MULTIPLIER: Record<VehicleClass, number> = {
  coupe: 1.0,
  suv: 1.18,
  track: 1.28,
};

export const VEHICLE_CLASS_LABELS: Record<VehicleClass, string> = {
  coupe: 'Coupe / GT',
  suv: 'Performance SUV',
  track: 'Track / Exotic',
};

export interface BookingFormValues {
  fullName: string;
  email: string;
  phone: string;
  vehicleMake: string;
  vehicleModel: string;
  vehicleYear: string;
  vehicleClass: VehicleClass;
  packageId: string;
  preferredDate: string;
  preferredSlot: string;
  pickupDelivery: boolean;
  notes: string;
}

export interface BookingValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof BookingFormValues, string>>;
}

export function getPaintById(id: PaintId): PaintFinish {
  return PAINT_COLORS.find((p) => p.id === id) ?? PAINT_COLORS[0];
}

export function getCameraPresetById(id: CameraPresetId): CameraPreset {
  return CAMERA_PRESETS.find((c) => c.id === id) ?? CAMERA_PRESETS[0];
}

export interface ScrollCameraState {
  position: [number, number, number];
  target: [number, number, number];
  carRotationY: number;
  fov: number;
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function smoothstep(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return c * c * (3 - 2 * c);
}

/**
 * Evaluates cinematic 3D camera coordinates along normalized scroll progress [0..1].
 * Keyframes glide smoothly from Hero 3/4 -> dramatic front aero -> low profile -> rear GT wing.
 */
export function evaluateScrollCamera(rawProgress: number): ScrollCameraState {
  const progress = Math.max(0, Math.min(1, rawProgress));

  const stops: Array<{ t: number; state: ScrollCameraState }> = [
    {
      t: 0.0,
      state: { position: [4.25, 1.38, 4.95], target: [-0.62, 0.54, 0.25], carRotationY: -0.22, fov: 38 },
    },
    {
      t: 0.35,
      state: { position: [4.75, 1.15, 2.55], target: [0.15, 0.52, 0.0], carRotationY: 0.38, fov: 36 },
    },
    {
      t: 0.7,
      state: { position: [0.3, 1.32, 5.75], target: [0.0, 0.56, 0.0], carRotationY: 1.05, fov: 35 },
    },
    {
      t: 1.0,
      state: { position: [-4.45, 1.62, 3.8], target: [-0.2, 0.62, 0.0], carRotationY: 1.68, fov: 38 },
    },
  ];

  let segIndex = 0;
  for (let i = 0; i < stops.length - 1; i++) {
    if (progress >= stops[i].t && progress <= stops[i + 1].t) {
      segIndex = i;
      break;
    }
  }

  const a = stops[segIndex];
  const b = stops[Math.min(segIndex + 1, stops.length - 1)];
  const span = Math.max(0.0001, b.t - a.t);
  const localT = smoothstep((progress - a.t) / span);

  return {
    position: [
      lerp(a.state.position[0], b.state.position[0], localT),
      lerp(a.state.position[1], b.state.position[1], localT),
      lerp(a.state.position[2], b.state.position[2], localT),
    ],
    target: [
      lerp(a.state.target[0], b.state.target[0], localT),
      lerp(a.state.target[1], b.state.target[1], localT),
      lerp(a.state.target[2], b.state.target[2], localT),
    ],
    carRotationY: lerp(a.state.carRotationY, b.state.carRotationY, localT),
    fov: lerp(a.state.fov, b.state.fov, localT),
  };
}

export interface CorrectionMetrics {
  sliderPercent: number;
  swirlCount: number;
  glossClarityPercent: number;
  reflectionScore: string;
}

/**
 * Maps before/after paint correction slider [0..100] to live swirl count (3400 -> 0)
 * and optical gloss clarity (58.0% -> 99.8%).
 */
export function calculateCorrectionMetrics(rawPercent: number): CorrectionMetrics {
  const sliderPercent = Math.max(0, Math.min(100, Math.round(rawPercent)));
  const swirlCount = Math.round(3400 * (1 - sliderPercent / 100));
  const glossClarityPercent = Number((58 + (sliderPercent / 100) * 41.8).toFixed(1));
  const reflectionScore =
    sliderPercent >= 90
      ? 'Concours Mirror'
      : sliderPercent >= 55
        ? 'Stage-1 Refined'
        : 'Heavy Swirl Haze';

  return {
    sliderPercent,
    swirlCount,
    glossClarityPercent,
    reflectionScore,
  };
}

export function calculatePackagePrice(
  basePrice: number,
  vehicleClass: VehicleClass,
  pickupDelivery = false,
): number {
  const safeBase = Number.isFinite(basePrice) && basePrice > 0 ? basePrice : 0;
  const multiplier = VEHICLE_CLASS_MULTIPLIER[vehicleClass] ?? 1;
  const deliveryFee = pickupDelivery ? 145 : 0;
  return Math.round(safeBase * multiplier) + deliveryFee;
}

export function parseEditablePrice(raw: string, fallback: number): number {
  const cleaned = raw.replace(/[^0-9]/g, '');
  if (!cleaned) return fallback;
  const parsed = Number.parseInt(cleaned, 10);
  if (!Number.isFinite(parsed) || parsed < 50) return Math.max(50, fallback);
  return Math.min(99999, parsed);
}

export function formatCurrency(amount: number): string {
  return `$${Math.round(amount).toLocaleString('en-US')}`;
}

export function validateBookingForm(values: BookingFormValues): BookingValidationResult {
  const errors: Partial<Record<keyof BookingFormValues, string>> = {};

  if (!values.fullName.trim() || values.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!values.email.trim() || !emailRegex.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  const digitsOnly = values.phone.replace(/\D/g, '');
  if (digitsOnly.length < 7) {
    errors.phone = 'Please enter a reachable phone number.';
  }

  if (!values.vehicleMake.trim()) {
    errors.vehicleMake = 'Enter vehicle make (e.g. Aston Martin, Ferrari, BMW).';
  }

  if (!values.vehicleModel.trim()) {
    errors.vehicleModel = 'Enter vehicle model.';
  }

  const yearNum = Number.parseInt(values.vehicleYear.trim(), 10);
  if (!Number.isFinite(yearNum) || yearNum < 1950 || yearNum > 2028) {
    errors.vehicleYear = 'Enter a valid model year (1950–2028).';
  }

  if (!values.preferredDate.trim()) {
    errors.preferredDate = 'Select a preferred appointment date.';
  }

  if (!values.preferredSlot.trim()) {
    errors.preferredSlot = 'Select an appointment time slot.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}
