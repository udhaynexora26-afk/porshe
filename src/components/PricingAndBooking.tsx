import { useState, type FormEvent } from 'react';
import { ArrowRight, Calendar, Check, CheckCircle2, Edit3, RotateCcw } from 'lucide-react';
import {
  INITIAL_PRICING_PACKAGES,
  VEHICLE_CLASS_LABELS,
  calculatePackagePrice,
  formatCurrency,
  parseEditablePrice,
  validateBookingForm,
  type BookingFormValues,
  type PricingPackage,
  type VehicleClass,
} from '../utils/vantrexLogic';

const TIME_SLOTS = ['09:00 AM', '11:30 AM', '02:00 PM', '04:30 PM'];

export interface ConfirmedReservation {
  reference: string;
  customerName: string;
  vehicleLabel: string;
  packageName: string;
  date: string;
  slot: string;
  totalPrice: number;
  pickupDelivery: boolean;
}

interface PricingAndBookingProps {
  selectedPackageId: string;
  onSelectPackageId: (id: string) => void;
  activePaintName: string;
}

export function PricingAndBooking({
  selectedPackageId,
  onSelectPackageId,
  activePaintName,
}: PricingAndBookingProps) {
  const [packages, setPackages] = useState<PricingPackage[]>(INITIAL_PRICING_PACKAGES);
  const [vehicleClass, setVehicleClass] = useState<VehicleClass>('coupe');
  const [editingPackageId, setEditingPackageId] = useState<string | null>(null);
  const [draftPriceInput, setDraftPriceInput] = useState<string>('');

  const [formValues, setFormValues] = useState<BookingFormValues>({
    fullName: '',
    email: '',
    phone: '',
    vehicleMake: '',
    vehicleModel: '',
    vehicleYear: '2025',
    vehicleClass: 'coupe',
    packageId: selectedPackageId,
    preferredDate: '2026-12-18',
    preferredSlot: '11:30 AM',
    pickupDelivery: false,
    notes: '',
  });

  const [formErrors, setFormErrors] = useState<Partial<Record<keyof BookingFormValues, string>>>({});
  const [reservations, setReservations] = useState<ConfirmedReservation[]>([]);
  const [latestConfirmation, setLatestConfirmation] = useState<ConfirmedReservation | null>(null);

  // Sync packageId when parent changes it (e.g. clicking Ceramic/Wrap CTA)
  const effectivePackageId = selectedPackageId || formValues.packageId;
  const activePackage = packages.find((p) => p.id === effectivePackageId) ?? packages[1];
  const estimatedTotal = calculatePackagePrice(
    activePackage.basePrice,
    formValues.vehicleClass,
    formValues.pickupDelivery,
  );

  const handleVehicleClassChange = (cls: VehicleClass) => {
    setVehicleClass(cls);
    setFormValues((prev) => ({ ...prev, vehicleClass: cls }));
  };

  const handleStartEditPrice = (pkg: PricingPackage) => {
    setEditingPackageId(pkg.id);
    setDraftPriceInput(String(pkg.basePrice));
  };

  const handleSaveEditedPrice = (pkgId: string, fallback: number) => {
    const parsed = parseEditablePrice(draftPriceInput, fallback);
    setPackages((prev) =>
      prev.map((pkg) => (pkg.id === pkgId ? { ...pkg, basePrice: parsed } : pkg)),
    );
    setEditingPackageId(null);
  };

  const handleResetPrices = () => {
    setPackages(INITIAL_PRICING_PACKAGES);
    setEditingPackageId(null);
  };

  const handleChoosePackage = (pkgId: string) => {
    onSelectPackageId(pkgId);
    setFormValues((prev) => ({ ...prev, packageId: pkgId, vehicleClass }));
    const bookingEl = document.getElementById('booking');
    bookingEl?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const payload: BookingFormValues = {
      ...formValues,
      packageId: effectivePackageId,
    };
    const result = validateBookingForm(payload);
    if (!result.valid) {
      setFormErrors(result.errors);
      return;
    }

    setFormErrors({});
    const confirmation: ConfirmedReservation = {
      reference: `VTX-${Math.floor(100000 + Math.random() * 899999)}`,
      customerName: payload.fullName.trim(),
      vehicleLabel: `${payload.vehicleYear.trim()} ${payload.vehicleMake.trim()} ${payload.vehicleModel.trim()}`,
      packageName: activePackage.name,
      date: payload.preferredDate,
      slot: payload.preferredSlot,
      totalPrice: estimatedTotal,
      pickupDelivery: payload.pickupDelivery,
    };

    setLatestConfirmation(confirmation);
    setReservations((prev) => [confirmation, ...prev]);
    setFormValues((prev) => ({
      ...prev,
      fullName: '',
      email: '',
      phone: '',
      vehicleMake: '',
      vehicleModel: '',
      notes: '',
    }));
  };

  const hasEditedPrices = packages.some(
    (p, idx) => p.basePrice !== INITIAL_PRICING_PACKAGES[idx].basePrice,
  );

  return (
    <>
      {/* SECTION 08: PRICING WITH EDITABLE PLACEHOLDERS */}
      <section
        id="pricing"
        className="relative border-t border-white/10 bg-[#06070A] py-24 sm:py-32"
      >
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-[0.2em] text-[#E11D2B] uppercase">
                08. Studio Packages
              </p>
              <h2 className="mt-3 font-display text-5xl font-bold italic leading-[0.98] tracking-tight text-white sm:text-6xl">
                Transparent <span className="text-[#E11D2B]">pricing.</span>
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-300">
                Select your vehicle class for instant bay pricing. Package base rates are editable placeholders—click any price to customize for your studio sheet.
              </p>
            </div>

            {/* Vehicle Class Selector + Reset Prices */}
            <div className="flex flex-wrap items-center gap-3">
              <div
                role="group"
                aria-label="Vehicle class pricing tier"
                className="inline-flex rounded-xl border border-white/10 bg-[#0D1017] p-1"
              >
                {(['coupe', 'suv', 'track'] as VehicleClass[]).map((cls) => {
                  const active = vehicleClass === cls;
                  return (
                    <button
                      key={cls}
                      type="button"
                      onClick={() => handleVehicleClassChange(cls)}
                      className={`whitespace-nowrap rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
                        active
                          ? 'bg-white text-[#06070A]'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      {VEHICLE_CLASS_LABELS[cls]}
                    </button>
                  );
                })}
              </div>

              {hasEditedPrices && (
                <button
                  type="button"
                  onClick={handleResetPrices}
                  className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-white/10 px-3 py-2 text-xs font-medium text-slate-400 hover:border-white/25 hover:text-white"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Reset Rates</span>
                </button>
              )}
            </div>
          </div>

          {/* 3 Package Cards */}
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {packages.map((pkg) => {
              const displayPrice = calculatePackagePrice(pkg.basePrice, vehicleClass, false);
              const isSelected = effectivePackageId === pkg.id;
              const isEditing = editingPackageId === pkg.id;

              return (
                <div
                  key={pkg.id}
                  data-testid={`pricing-card-${pkg.id}`}
                  className={`flex flex-col justify-between rounded-2xl border p-7 transition-colors ${
                    pkg.featured
                      ? 'border-[#E11D2B]/60 bg-[#11141D]'
                      : 'border-white/10 bg-[#0B0E14]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-400">
                      <span>{pkg.duration}</span>
                      {pkg.featured ? (
                        <span className="font-semibold text-[#E11D2B]">Most Requested</span>
                      ) : (
                        <span>Studio Certified</span>
                      )}
                    </div>

                    <h3 className="mt-3 font-display text-3xl font-bold italic text-white">
                      {pkg.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">
                      {pkg.tagline}
                    </p>

                    {/* Editable Price Block */}
                    <div className="mt-6 border-y border-white/10 py-5">
                      {isEditing ? (
                        <div className="flex items-center gap-2">
                          <label htmlFor={`edit-price-${pkg.id}`} className="sr-only">
                            Edit base price for {pkg.name}
                          </label>
                          <span className="font-mono-tabular text-lg text-slate-400">$</span>
                          <input
                            id={`edit-price-${pkg.id}`}
                            type="text"
                            inputMode="numeric"
                            value={draftPriceInput}
                            onChange={(e) => setDraftPriceInput(e.target.value)}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter') {
                                handleSaveEditedPrice(pkg.id, pkg.basePrice);
                              }
                            }}
                            className="w-28 rounded-lg border border-[#E11D2B] bg-[#06070A] px-3 py-1.5 font-mono-tabular text-xl font-semibold text-white"
                          />
                          <button
                            type="button"
                            onClick={() => handleSaveEditedPrice(pkg.id, pkg.basePrice)}
                            className="rounded-lg bg-[#E11D2B] px-3 py-2 text-xs font-semibold text-white hover:bg-[#c81623]"
                          >
                            Save
                          </button>
                          <button
                            type="button"
                            onClick={() => setEditingPackageId(null)}
                            className="rounded-lg border border-white/15 px-3 py-2 text-xs text-slate-300 hover:text-white"
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <div className="flex items-baseline justify-between gap-3">
                          <div>
                            <span
                              data-testid={`price-amount-${pkg.id}`}
                              className="font-mono-tabular text-4xl font-semibold text-white"
                            >
                              {formatCurrency(displayPrice)}
                            </span>
                            <span className="ml-2 text-xs text-slate-400">
                              {VEHICLE_CLASS_LABELS[vehicleClass]}
                            </span>
                          </div>
                          <button
                            type="button"
                            aria-label={`Edit base price for ${pkg.name}`}
                            onClick={() => handleStartEditPrice(pkg)}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 px-2.5 py-1.5 text-xs text-slate-400 transition-colors hover:border-white/30 hover:text-white"
                          >
                            <Edit3 className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Edit Price</span>
                          </button>
                        </div>
                      )}
                    </div>

                    <ul className="mt-6 space-y-3 text-sm text-slate-300">
                      {pkg.deliverables.map((line) => (
                        <li key={line} className="flex items-start gap-2.5">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#E11D2B]" aria-hidden="true" />
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleChoosePackage(pkg.id)}
                    className={`mt-8 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-colors ${
                      isSelected
                        ? 'bg-[#E11D2B] text-white hover:bg-[#c81623]'
                        : 'border border-white/15 bg-white/5 text-white hover:border-white/35 hover:bg-white/10'
                    }`}
                  >
                    <span>{isSelected ? 'Selected — Proceed to Book' : `Select ${pkg.name}`}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 09: BOOK AN EXPERIENCE */}
      <section
        id="booking"
        className="relative border-t border-white/10 bg-[#090B11] py-24 sm:py-32"
      >
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <div className="grid items-start gap-10 lg:grid-cols-12">
            {/* Left Column: Summary & Live Reservations */}
            <div className="lg:col-span-5">
              <p className="text-xs font-medium tracking-[0.2em] text-[#E11D2B] uppercase">
                09. Book an Experience
              </p>
              <h2 className="mt-3 font-display text-5xl font-bold italic leading-[0.98] tracking-tight text-white sm:text-6xl">
                Price it. <span className="text-[#E11D2B]">Book it.</span>
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-300">
                Reserve a private detailing bay in our climate-controlled studio. Choose your package, vehicle details, and preferred arrival window.
              </p>

              {/* Live Order Summary Card */}
              <div className="mt-8 rounded-2xl border border-white/10 bg-[#0E1118] p-6">
                <p className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
                  Reservation Summary
                </p>
                <div className="mt-4 space-y-3 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">Selected Package</span>
                    <span className="font-semibold text-white">{activePackage.name}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">Vehicle Class</span>
                    <span className="text-slate-200">
                      {VEHICLE_CLASS_LABELS[formValues.vehicleClass]}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">3D Studio Spec</span>
                    <span className="text-slate-200">{activePaintName}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">Enclosed Pickup &amp; Drop-off</span>
                    <span className="font-mono-tabular text-slate-200">
                      {formValues.pickupDelivery ? '+$145' : 'Drop-off at Studio'}
                    </span>
                  </div>
                </div>

                <div className="mt-5 flex items-baseline justify-between border-t border-white/10 pt-5">
                  <span className="text-sm font-medium text-slate-300">Estimated Total</span>
                  <span
                    data-testid="booking-total-price"
                    className="font-mono-tabular text-3xl font-semibold text-white"
                  >
                    {formatCurrency(estimatedTotal)}
                  </span>
                </div>
              </div>

              {/* Confirmed Reservations Ledger */}
              {reservations.length > 0 && (
                <div
                  data-testid="confirmed-reservations-list"
                  className="mt-6 rounded-2xl border border-emerald-500/30 bg-emerald-950/20 p-6"
                >
                  <div className="flex items-center gap-2 text-emerald-400">
                    <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                    <h3 className="text-sm font-semibold">
                      Scheduled Studio Appointments ({reservations.length})
                    </h3>
                  </div>
                  <div className="mt-4 space-y-3">
                    {reservations.map((res) => (
                      <div
                        key={res.reference}
                        className="rounded-xl border border-white/10 bg-[#07090E] p-4 text-xs"
                      >
                        <div className="flex items-center justify-between font-mono-tabular text-emerald-300">
                          <span>{res.reference}</span>
                          <span>{formatCurrency(res.totalPrice)}</span>
                        </div>
                        <p className="mt-1.5 text-sm font-semibold text-white">
                          {res.vehicleLabel} — {res.packageName}
                        </p>
                        <p className="mt-1 text-slate-400">
                          {res.customerName} · {res.date} at {res.slot}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Right Column: Interactive Validated Booking Form */}
            <div className="rounded-2xl border border-white/10 bg-[#0E1118] p-6 sm:p-9 lg:col-span-7">
              {latestConfirmation && (
                <div
                  role="status"
                  data-testid="booking-confirmation-banner"
                  className="mb-6 flex items-start justify-between gap-4 rounded-xl border border-emerald-500/40 bg-emerald-950/35 p-4 text-sm text-emerald-100"
                >
                  <div>
                    <p className="font-semibold text-emerald-300">
                      Bay Reserved · Confirmation {latestConfirmation.reference}
                    </p>
                    <p className="mt-1 text-xs text-emerald-100/90">
                      {latestConfirmation.customerName}, your {latestConfirmation.vehicleLabel} is booked for {latestConfirmation.packageName} on {latestConfirmation.date} at {latestConfirmation.slot}.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setLatestConfirmation(null)}
                    className="shrink-0 text-xs text-emerald-300 underline hover:text-white"
                  >
                    Dismiss
                  </button>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                {/* Service Selection */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="booking-package"
                      className="block text-xs font-medium text-slate-300"
                    >
                      Service Package
                    </label>
                    <select
                      id="booking-package"
                      value={effectivePackageId}
                      onChange={(e) => {
                        onSelectPackageId(e.target.value);
                        setFormValues((prev) => ({ ...prev, packageId: e.target.value }));
                      }}
                      className="mt-2 h-11 w-full rounded-lg border border-white/15 bg-[#06070A] px-3.5 text-sm text-white focus:border-[#E11D2B]"
                    >
                      {packages.map((pkg) => (
                        <option key={pkg.id} value={pkg.id}>
                          {pkg.name} ({formatCurrency(calculatePackagePrice(pkg.basePrice, formValues.vehicleClass))})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-class"
                      className="block text-xs font-medium text-slate-300"
                    >
                      Vehicle Class
                    </label>
                    <select
                      id="booking-class"
                      value={formValues.vehicleClass}
                      onChange={(e) => handleVehicleClassChange(e.target.value as VehicleClass)}
                      className="mt-2 h-11 w-full rounded-lg border border-white/15 bg-[#06070A] px-3.5 text-sm text-white focus:border-[#E11D2B]"
                    >
                      <option value="coupe">Coupe / GT</option>
                      <option value="suv">Performance SUV</option>
                      <option value="track">Track / Exotic</option>
                    </select>
                  </div>
                </div>

                {/* Vehicle Details */}
                <div className="grid gap-4 sm:grid-cols-3">
                  <div>
                    <label
                      htmlFor="vehicle-make"
                      className="block text-xs font-medium text-slate-300"
                    >
                      Vehicle Make
                    </label>
                    <input
                      id="vehicle-make"
                      type="text"
                      placeholder="e.g. Aston Martin"
                      value={formValues.vehicleMake}
                      onChange={(e) =>
                        setFormValues((prev) => ({ ...prev, vehicleMake: e.target.value }))
                      }
                      aria-invalid={Boolean(formErrors.vehicleMake)}
                      className="mt-2 h-11 w-full rounded-lg border border-white/15 bg-[#06070A] px-3.5 text-sm text-white placeholder:text-slate-500 focus:border-[#E11D2B]"
                    />
                    {formErrors.vehicleMake && (
                      <p className="mt-1 text-xs text-[#ff6b78]">{formErrors.vehicleMake}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="vehicle-model"
                      className="block text-xs font-medium text-slate-300"
                    >
                      Vehicle Model
                    </label>
                    <input
                      id="vehicle-model"
                      type="text"
                      placeholder="e.g. Vantage GT"
                      value={formValues.vehicleModel}
                      onChange={(e) =>
                        setFormValues((prev) => ({ ...prev, vehicleModel: e.target.value }))
                      }
                      aria-invalid={Boolean(formErrors.vehicleModel)}
                      className="mt-2 h-11 w-full rounded-lg border border-white/15 bg-[#06070A] px-3.5 text-sm text-white placeholder:text-slate-500 focus:border-[#E11D2B]"
                    />
                    {formErrors.vehicleModel && (
                      <p className="mt-1 text-xs text-[#ff6b78]">{formErrors.vehicleModel}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="vehicle-year"
                      className="block text-xs font-medium text-slate-300"
                    >
                      Model Year
                    </label>
                    <input
                      id="vehicle-year"
                      type="text"
                      inputMode="numeric"
                      placeholder="2025"
                      value={formValues.vehicleYear}
                      onChange={(e) =>
                        setFormValues((prev) => ({ ...prev, vehicleYear: e.target.value }))
                      }
                      aria-invalid={Boolean(formErrors.vehicleYear)}
                      className="mt-2 h-11 w-full rounded-lg border border-white/15 bg-[#06070A] px-3.5 font-mono-tabular text-sm text-white placeholder:text-slate-500 focus:border-[#E11D2B]"
                    />
                    {formErrors.vehicleYear && (
                      <p className="mt-1 text-xs text-[#ff6b78]">{formErrors.vehicleYear}</p>
                    )}
                  </div>
                </div>

                {/* Preferred Date & Arrival Slot */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="preferred-date"
                      className="flex items-center gap-1.5 text-xs font-medium text-slate-300"
                    >
                      <Calendar className="h-3.5 w-3.5 text-[#E11D2B]" aria-hidden="true" />
                      <span>Preferred Date</span>
                    </label>
                    <input
                      id="preferred-date"
                      type="date"
                      value={formValues.preferredDate}
                      onChange={(e) =>
                        setFormValues((prev) => ({ ...prev, preferredDate: e.target.value }))
                      }
                      aria-invalid={Boolean(formErrors.preferredDate)}
                      className="mt-2 h-11 w-full rounded-lg border border-white/15 bg-[#06070A] px-3.5 font-mono-tabular text-sm text-white focus:border-[#E11D2B]"
                    />
                    {formErrors.preferredDate && (
                      <p className="mt-1 text-xs text-[#ff6b78]">{formErrors.preferredDate}</p>
                    )}
                  </div>

                  <div>
                    <span className="block text-xs font-medium text-slate-300">
                      Arrival Window
                    </span>
                    <div className="mt-2 grid grid-cols-2 gap-2">
                      {TIME_SLOTS.map((slot) => {
                        const active = formValues.preferredSlot === slot;
                        return (
                          <button
                            key={slot}
                            type="button"
                            onClick={() =>
                              setFormValues((prev) => ({ ...prev, preferredSlot: slot }))
                            }
                            className={`h-10 whitespace-nowrap rounded-lg border font-mono-tabular text-xs font-medium transition-colors ${
                              active
                                ? 'border-[#E11D2B] bg-[#E11D2B]/20 text-white'
                                : 'border-white/10 bg-[#06070A] text-slate-400 hover:border-white/30 hover:text-white'
                            }`}
                          >
                            {slot}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Contact Info */}
                <div className="grid gap-4 sm:grid-cols-3">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-slate-300"
                    >
                      Full Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      placeholder="Julian Mercer"
                      value={formValues.fullName}
                      onChange={(e) =>
                        setFormValues((prev) => ({ ...prev, fullName: e.target.value }))
                      }
                      aria-invalid={Boolean(formErrors.fullName)}
                      className="mt-2 h-11 w-full rounded-lg border border-white/15 bg-[#06070A] px-3.5 text-sm text-white placeholder:text-slate-500 focus:border-[#E11D2B]"
                    />
                    {formErrors.fullName && (
                      <p className="mt-1 text-xs text-[#ff6b78]">{formErrors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium text-slate-300"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      placeholder="julian@domain.com"
                      value={formValues.email}
                      onChange={(e) =>
                        setFormValues((prev) => ({ ...prev, email: e.target.value }))
                      }
                      aria-invalid={Boolean(formErrors.email)}
                      className="mt-2 h-11 w-full rounded-lg border border-white/15 bg-[#06070A] px-3.5 text-sm text-white placeholder:text-slate-500 focus:border-[#E11D2B]"
                    />
                    {formErrors.email && (
                      <p className="mt-1 text-xs text-[#ff6b78]">{formErrors.email}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-medium text-slate-300"
                    >
                      Phone Number
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      placeholder="+1 (305) 555-0194"
                      value={formValues.phone}
                      onChange={(e) =>
                        setFormValues((prev) => ({ ...prev, phone: e.target.value }))
                      }
                      aria-invalid={Boolean(formErrors.phone)}
                      className="mt-2 h-11 w-full rounded-lg border border-white/15 bg-[#06070A] px-3.5 text-sm text-white placeholder:text-slate-500 focus:border-[#E11D2B]"
                    />
                    {formErrors.phone && (
                      <p className="mt-1 text-xs text-[#ff6b78]">{formErrors.phone}</p>
                    )}
                  </div>
                </div>

                {/* Pickup Toggle & Notes */}
                <div className="flex items-center justify-between gap-4 rounded-xl border border-white/10 bg-[#06070A] px-4 py-3.5">
                  <div>
                    <label
                      htmlFor="pickup-delivery"
                      className="text-sm font-medium text-white"
                    >
                      Enclosed Concierge Pickup &amp; Drop-off
                    </label>
                    <p className="text-xs text-slate-400">
                      Insured hydraulic enclosed carrier within 30 miles (+$145)
                    </p>
                  </div>
                  <input
                    id="pickup-delivery"
                    type="checkbox"
                    checked={formValues.pickupDelivery}
                    onChange={(e) =>
                      setFormValues((prev) => ({ ...prev, pickupDelivery: e.target.checked }))
                    }
                    className="h-5 w-5 cursor-pointer rounded accent-[#E11D2B]"
                  />
                </div>

                <div>
                  <label htmlFor="booking-notes" className="block text-xs font-medium text-slate-300">
                    Finish Notes or Paint Concerns (Optional)
                  </label>
                  <textarea
                    id="booking-notes"
                    rows={2}
                    placeholder="Mention PPF edges, track rubber marks, or custom wrap requests..."
                    value={formValues.notes}
                    onChange={(e) =>
                      setFormValues((prev) => ({ ...prev, notes: e.target.value }))
                    }
                    className="mt-2 w-full rounded-lg border border-white/15 bg-[#06070A] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#E11D2B]"
                  />
                </div>

                <button
                  type="submit"
                  className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#E11D2B] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#c81623]"
                >
                  <span>Confirm Studio Reservation · {formatCurrency(estimatedTotal)}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
