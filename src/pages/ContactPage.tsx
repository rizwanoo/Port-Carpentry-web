import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Check, Copy } from 'lucide-react';
import { BRAND, SUPPORTING_VISUALS } from '../data/portCarpentry';
import { BorderlessCTA } from '../components/BorderlessCTA';

interface EnquiryFormState {
  fullName: string;
  email: string;
  phone: string;
  projectLocation: string;
  workType: string;
  description: string;
  preferredMethod: string;
  website: string; // honeypot
}

const WORK_TYPES = [
  'Structural Framing & Timber Work',
  'Decks & Exterior Carpentry',
  'Interior Cabinetry & Shop Finishing',
  'Precision Millwork, Routing & Site Prep',
  'General Carpentry Enquiry',
];

const CONTACT_METHODS = ['Facebook Message', 'Email', 'Phone'];

export const ContactPage: React.FC = () => {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [csrfToken, setCsrfToken] = useState<string>('');
  const [form, setForm] = useState<EnquiryFormState>({
    fullName: '',
    email: '',
    phone: '',
    projectLocation: '',
    workType: WORK_TYPES[0],
    description: '',
    preferredMethod: CONTACT_METHODS[0],
    website: '',
  });
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [statusError, setStatusError] = useState<string>('');
  const [submitting, setSubmitting] = useState(false);
  const [validatedResult, setValidatedResult] = useState<{
    message: string;
    formattedBrief: string;
    dispatched: boolean;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);

    fetch('/api/csrf-token')
      .then((res) => res.json())
      .then((data) => {
        if (data?.token) setCsrfToken(data.token);
      })
      .catch(() => {});

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !rootRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.contact-fade', {
        y: 24,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusError('');
    setFieldErrors({});
    setValidatedResult(null);
    setSubmitting(true);

    try {
      const response = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, csrfToken }),
      });
      const data = await response.json();

      if (!response.ok || !data.ok) {
        if (data?.fieldErrors) setFieldErrors(data.fieldErrors);
        setStatusError(
          data?.error || 'Please check the form fields and try again.'
        );
      } else {
        setValidatedResult({
          message: data.message,
          formattedBrief: data.formattedBrief,
          dispatched: Boolean(data.dispatched),
        });
      }
    } catch {
      setStatusError(
        'Could not reach the validation server. You can message Port Carpentry directly on Facebook anytime.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopyBrief = async () => {
    if (!validatedResult?.formattedBrief) return;
    try {
      await navigator.clipboard.writeText(validatedResult.formattedBrief);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div ref={rootRef} className="w-full">
      {/* 1. LONGVIEW REGIONAL HEADER BEHIND TRANSPARENT NAVBAR */}
      <section className="relative min-h-[64svh] flex items-end pb-16 lg:pb-24 pt-36 overflow-hidden bg-[#1B2E26]">
        <img
          src={SUPPORTING_VISUALS.longviewRegion.src}
          alt={SUPPORTING_VISUALS.longviewRegion.alt}
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/45 to-black/35"
        />

        <div className="relative z-10 max-w-[1440px] mx-auto w-full px-5 sm:px-8 lg:px-12 text-white">
          <p className="contact-fade text-xs font-semibold tracking-[0.16em] uppercase text-[#C99A5B] mb-4">
            {BRAND.location} &middot; {BRAND.postalCode}
          </p>
          <h1 className="contact-fade font-display font-extrabold text-[clamp(2.4rem,4.8vw,4.25rem)] leading-[1.06] max-w-3xl text-white">
            Start a Conversation with Port Carpentry.
          </h1>
          <p className="contact-fade mt-5 text-base sm:text-lg text-[#FAF7F0]/90 max-w-2xl leading-relaxed">
            No call center, no middlemen. Send a direct message through Port Carpentry’s official Facebook profile or organize your project details below.
          </p>
          <p className="contact-fade mt-3 text-xs text-[#FAF7F0]/70">
            {SUPPORTING_VISUALS.longviewRegion.note}
          </p>
        </div>
      </section>

      {/* 2. PRIMARY FACEBOOK CONTACT + REAL CARPENTER TRUST ANCHOR */}
      <section className="bg-[#FAF7F0] text-[#2C3232] py-20 lg:py-28">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#B87345] mb-3">
                Primary Contact Method
              </p>
              <h2 className="font-display font-bold text-[clamp(1.9rem,3.4vw,2.9rem)] leading-[1.12] text-[#2C3232]">
                Message Directly on Facebook
              </h2>
              <p className="mt-5 text-base text-[#454B49] leading-relaxed max-w-xl">
                Port Carpentry handles project enquiries directly through Facebook Messages rather than a public phone line or corporate inbox. Feel free to attach photos of your space, rough dimensions, or framing questions.
              </p>

              <div className="mt-8 pt-8 border-t border-[#2C3232]/15 grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
                <div>
                  <p className="text-xs uppercase tracking-[0.1em] text-[#75523D] font-semibold">
                    Business
                  </p>
                  <p className="mt-1 font-semibold text-[#2C3232]">
                    {BRAND.name} &middot; {BRAND.category}
                  </p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.1em] text-[#75523D] font-semibold">
                    Location Reference
                  </p>
                  <p className="mt-1 font-semibold text-[#2C3232]">
                    LONGVIEW, WASHINGTON, USA &middot; {BRAND.postalCode}
                  </p>
                </div>
              </div>

              <div className="mt-10">
                <BorderlessCTA
                  label="MESSAGE PORT CARPENTRY"
                  href={BRAND.facebookUrl}
                  className="text-[#263F35] hover:text-[#B87345] text-base"
                />
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-12 gap-5 items-end">
              <div className="col-span-6">
                <div className="reveal-frame aspect-square w-full">
                  <img
                    src={BRAND.ownerPortraitSrc}
                    alt="Port Carpentry owner portrait"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>
              <div className="col-span-6">
                <div className="reveal-frame aspect-[3/4] w-full">
                  <img
                    src="/assets/images/port-carpentry/workshop/tool-trailer.jpg"
                    alt="Inside Port Carpentry mobile jobsite tool trailer"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. PROJECT ENQUIRY BRIEF BUILDER (Natural Cream — Architectural Underline Inputs) */}
      <section className="bg-[#F1EBDD] text-[#2C3232] py-20 lg:py-28 border-t border-[#2C3232]/10">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#75523D] mb-3">
                Project Brief Builder
              </p>
              <h2 className="font-display font-bold text-[clamp(1.9rem,3.2vw,2.75rem)] leading-[1.12]">
                Organise Your Project Details
              </h2>
              <p className="mt-5 text-base text-[#454B49] leading-relaxed">
                Fill out the details of your carpentry project below. Because no separate business email address is attached to this site, submitting validates your brief and prepares a clean summary you can paste straight into a Facebook message to Port Carpentry.
              </p>
              <div className="mt-8 reveal-frame aspect-[4/3] w-full">
                <img
                  src="/assets/images/port-carpentry/owner/owner-high-plate.jpg"
                  alt="Framing wall top plate view from Port Carpentry jobsite"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7">
              <form onSubmit={handleSubmit} noValidate className="space-y-7">
                {/* Honeypot spam guard */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="website">Website</label>
                  <input
                    id="website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={form.website}
                    onChange={handleChange}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div>
                    <label
                      htmlFor="fullName"
                      className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#2C3232]"
                    >
                      Full Name *
                    </label>
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      required
                      value={form.fullName}
                      onChange={handleChange}
                      placeholder="Your full name"
                      className="editorial-input"
                    />
                    {fieldErrors.fullName && (
                      <p className="mt-1.5 text-xs text-[#9E2A2B] font-medium">
                        {fieldErrors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#2C3232]"
                    >
                      Email Address *
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      className="editorial-input"
                    />
                    {fieldErrors.email && (
                      <p className="mt-1.5 text-xs text-[#9E2A2B] font-medium">
                        {fieldErrors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#2C3232]"
                    >
                      Phone Number (Optional)
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="(360) 000-0000"
                      className="editorial-input"
                    />
                    {fieldErrors.phone && (
                      <p className="mt-1.5 text-xs text-[#9E2A2B] font-medium">
                        {fieldErrors.phone}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="projectLocation"
                      className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#2C3232]"
                    >
                      Project Location *
                    </label>
                    <input
                      id="projectLocation"
                      name="projectLocation"
                      type="text"
                      required
                      value={form.projectLocation}
                      onChange={handleChange}
                      placeholder="Longview, WA"
                      className="editorial-input"
                    />
                    {fieldErrors.projectLocation && (
                      <p className="mt-1.5 text-xs text-[#9E2A2B] font-medium">
                        {fieldErrors.projectLocation}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div>
                    <label
                      htmlFor="workType"
                      className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#2C3232]"
                    >
                      Type of Carpentry Work *
                    </label>
                    <select
                      id="workType"
                      name="workType"
                      value={form.workType}
                      onChange={handleChange}
                      className="editorial-input cursor-pointer"
                    >
                      {WORK_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                    {fieldErrors.workType && (
                      <p className="mt-1.5 text-xs text-[#9E2A2B] font-medium">
                        {fieldErrors.workType}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="preferredMethod"
                      className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#2C3232]"
                    >
                      Preferred Contact Method *
                    </label>
                    <select
                      id="preferredMethod"
                      name="preferredMethod"
                      value={form.preferredMethod}
                      onChange={handleChange}
                      className="editorial-input cursor-pointer"
                    >
                      {CONTACT_METHODS.map((method) => (
                        <option key={method} value={method}>
                          {method}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="description"
                    className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#2C3232]"
                  >
                    Project Description *
                  </label>
                  <textarea
                    id="description"
                    name="description"
                    rows={4}
                    required
                    value={form.description}
                    onChange={handleChange}
                    placeholder="Describe what you need built, framed, repaired, or installed..."
                    className="editorial-input resize-y"
                  />
                  {fieldErrors.description && (
                    <p className="mt-1.5 text-xs text-[#9E2A2B] font-medium">
                      {fieldErrors.description}
                    </p>
                  )}
                </div>

                {statusError && (
                  <p role="alert" className="text-sm font-medium text-[#9E2A2B]">
                    {statusError}
                  </p>
                )}

                <div className="pt-2 flex flex-wrap items-center gap-8">
                  <BorderlessCTA
                    type="submit"
                    disabled={submitting}
                    label={submitting ? 'VALIDATING BRIEF' : 'PREPARE PROJECT BRIEF'}
                    className="text-[#263F35] hover:text-[#B87345]"
                  />
                  <BorderlessCTA
                    label="OR MESSAGE DIRECTLY ON FACEBOOK"
                    href={BRAND.facebookUrl}
                    className="text-[#75523D] hover:text-[#B87345]"
                  />
                </div>
              </form>

              {validatedResult && (
                <div
                  role="status"
                  className="mt-10 pt-8 border-t border-[#263F35]/30 space-y-4"
                >
                  <p className="text-sm font-semibold text-[#263F35]">
                    {validatedResult.message}
                  </p>
                  <pre className="whitespace-pre-wrap font-body text-sm text-[#2C3232] bg-[#FAF7F0] p-5 border-t border-b border-[#2C3232]/15 leading-relaxed">
                    {validatedResult.formattedBrief}
                  </pre>
                  <div className="flex flex-wrap items-center gap-8 pt-2">
                    <button
                      type="button"
                      onClick={handleCopyBrief}
                      className="cta-editorial text-[#263F35] hover:text-[#B87345]"
                    >
                      {copied ? (
                        <>
                          <Check className="w-4 h-4" />
                          <span>COPIED TO CLIPBOARD</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" />
                          <span>COPY PROJECT BRIEF</span>
                        </>
                      )}
                    </button>
                    <BorderlessCTA
                      label="MESSAGE PORT CARPENTRY"
                      href={BRAND.facebookUrl}
                      className="text-[#B87345] hover:text-[#263F35]"
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
