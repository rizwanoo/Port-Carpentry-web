import React, { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import {
  AUTHENTIC_GALLERY,
  AuthenticPhoto,
  BRAND,
  OWNER_STORY,
} from '../data/portCarpentry';
import { BorderlessCTA } from '../components/BorderlessCTA';

gsap.registerPlugin(ScrollTrigger);

type GalleryFilter = 'all' | AuthenticPhoto['category'];

const FILTER_OPTIONS: { id: GalleryFilter; label: string }[] = [
  { id: 'all', label: 'All Work' },
  { id: 'framing', label: 'Framing & Timber' },
  { id: 'decks', label: 'Decks & Exterior' },
  { id: 'cabinetry', label: 'Cabinetry & Shop' },
  { id: 'tools', label: 'Tools & Trailer' },
  { id: 'owner', label: 'Behind the Scenes' },
];

export const AboutProjectsPage: React.FC = () => {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [filter, setFilter] = useState<GalleryFilter>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const location = useLocation();

  const filteredPhotos =
    filter === 'all'
      ? AUTHENTIC_GALLERY
      : AUTHENTIC_GALLERY.filter((item) => item.category === filter);

  useEffect(() => {
    if (location.hash === '#gallery') {
      const el = document.getElementById('gallery');
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: 'smooth' }), 60);
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, [location.hash]);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !rootRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.about-hero-fade', {
        y: 26,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.utils.toArray<HTMLElement>('.about-reveal').forEach((el) => {
        gsap.from(el, {
          y: 28,
          opacity: 0,
          duration: 0.75,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            once: true,
          },
        });
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  // Lightbox keyboard navigation
  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredPhotos.length
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredPhotos.length) % filteredPhotos.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, filteredPhotos.length]);

  const activePhoto =
    lightboxIndex !== null ? filteredPhotos[lightboxIndex] : null;

  return (
    <div ref={rootRef} className="w-full">
      {/* 1. OWNER-CENTERED OPENING HERO (Full-width Deep Forest Green behind transparent navbar) */}
      <section className="relative min-h-[92svh] bg-[#263F35] text-[#FAF7F0] pt-32 pb-20 lg:pb-28 flex items-center overflow-hidden">
        <div className="max-w-[1440px] mx-auto w-full px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            <div className="lg:col-span-6">
              <p className="about-hero-fade text-xs font-semibold tracking-[0.16em] uppercase text-[#C99A5B] mb-4">
                About the Carpenter &middot; {BRAND.shortLocation}
              </p>
              <h1 className="about-hero-fade font-display font-extrabold text-[clamp(2.4rem,4.6vw,4.1rem)] leading-[1.06] text-white">
                Meet the Goofy Carpenter Behind Port Carpentry.
              </h1>
              <p className="about-hero-fade mt-6 text-base sm:text-lg text-[#F1EBDD]/90 leading-relaxed max-w-xl">
                “{BRAND.bio}”
              </p>
              <p className="about-hero-fade mt-5 text-base text-[#F1EBDD]/80 leading-relaxed max-w-xl">
                {OWNER_STORY.portraitStory}
              </p>

              <div className="about-hero-fade mt-9 flex flex-wrap items-center gap-8">
                <BorderlessCTA
                  label="VIEW THE GALLERY"
                  to="/about#gallery"
                  className="text-[#C99A5B] hover:text-white"
                />
                <BorderlessCTA
                  label="MESSAGE PORT CARPENTRY"
                  href={BRAND.facebookUrl}
                  className="text-white hover:text-[#C99A5B]"
                />
              </div>
            </div>

            {/* Dual Editorial Owner Photography Composition */}
            <div className="lg:col-span-6 about-hero-fade">
              <div className="grid grid-cols-12 gap-4 sm:gap-6 items-end">
                <div className="col-span-7">
                  <div className="reveal-frame aspect-square w-full">
                    <img
                      src={BRAND.ownerPortraitSrc}
                      alt="Official black-and-white portrait of the Port Carpentry owner"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                </div>
                <div className="col-span-5">
                  <div className="reveal-frame aspect-[3/4] w-full">
                    <img
                      src="/assets/images/port-carpentry/owner/owner-trusses.jpg"
                      alt="Owner standing on framed roof trusses overlooking evergreens"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                </div>
              </div>
              <p className="mt-3 text-xs text-[#F1EBDD]/65">
                Left: Official Facebook portrait &middot; Right: Walking the trusses on site
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. AUTHENTIC PERSONALITY & REAL QUOTES STRIP (Natural Cream — Zero Cards) */}
      <section className="bg-[#F1EBDD] text-[#2C3232] py-20 lg:py-28">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-12 border-b border-[#2C3232]/15 items-end about-reveal">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#B87345] mb-3">
                Straight from Facebook
              </p>
              <h2 className="font-display font-bold text-[clamp(1.9rem,3.2vw,2.75rem)] leading-[1.15]">
                Craftsmanship without the corporate act.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm sm:text-base text-[#454B49]">
                Port Carpentry keeps things real—sharing the actual wins, long framing days, and jobsite laughs with {BRAND.followersNote.toLowerCase()}.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10 pt-12">
            {OWNER_STORY.authenticQuotes.map((item) => (
              <div
                key={item.quote}
                className="about-reveal pb-8 border-b border-[#2C3232]/12"
              >
                <p className="font-display font-semibold text-xl sm:text-2xl text-[#2C3232] leading-snug">
                  “{item.quote}”
                </p>
                <p className="mt-3 text-xs font-semibold tracking-[0.08em] uppercase text-[#75523D]">
                  {item.context}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. OPEN REAL CARPENTRY PROJECT GALLERY (#gallery — Warm Ivory, Zero Cards) */}
      <section id="gallery" className="bg-[#FAF7F0] text-[#2C3232] py-20 lg:py-32 scroll-mt-20">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-[#2C3232]/15">
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#B87345] mb-3">
                Original Port Carpentry Photography
              </p>
              <h2 className="font-display font-bold text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.12]">
                Real Builds, Tools &amp; Jobsite Moments
              </h2>
            </div>

            {/* Borderless Underlined Filter Tabs */}
            <div
              role="tablist"
              aria-label="Filter carpentry projects by category"
              className="flex flex-wrap items-center gap-6"
            >
              {FILTER_OPTIONS.map((opt) => {
                const isActive = filter === opt.id;
                return (
                  <button
                    key={opt.id}
                    role="tab"
                    aria-selected={isActive}
                    type="button"
                    onClick={() => {
                      setFilter(opt.id);
                      setLightboxIndex(null);
                    }}
                    className={`bg-transparent border-none pb-1.5 px-0 text-xs sm:text-sm font-semibold tracking-[0.08em] uppercase whitespace-nowrap shrink-0 cursor-pointer transition-colors relative ${
                      isActive
                        ? 'text-[#B87345]'
                        : 'text-[#454B49] hover:text-[#2C3232]'
                    }`}
                  >
                    {opt.label}
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#B87345]"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Asymmetric Borderless Editorial Photo Stream */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-12 gap-x-8 gap-y-12 items-start">
            {filteredPhotos.map((photo, index) => {
              // Vary spans cleanly for editorial rhythm without card boxes
              const spanPattern = index % 5;
              const colClass =
                spanPattern === 0
                  ? 'md:col-span-7'
                  : spanPattern === 1
                  ? 'md:col-span-5'
                  : spanPattern === 2
                  ? 'md:col-span-4'
                  : spanPattern === 3
                  ? 'md:col-span-4'
                  : 'md:col-span-4';

              const aspectClass =
                spanPattern === 0
                  ? 'aspect-[16/11]'
                  : spanPattern === 1
                  ? 'aspect-[4/5]'
                  : 'aspect-[3/4]';

              return (
                <figure
                  key={photo.id}
                  className={`${colClass} m-0 group`}
                >
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(index)}
                    aria-label={`Open full view: ${photo.caption}`}
                    className="block w-full text-left bg-transparent border-none p-0 cursor-zoom-in focus-visible:outline-2 focus-visible:outline-[#B87345] focus-visible:outline-offset-4"
                  >
                    <div className={`reveal-frame ${aspectClass} w-full bg-[#EAE9E3]`}>
                      <img
                        src={photo.src}
                        alt={photo.alt}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </button>
                  <figcaption className="mt-3 flex items-baseline justify-between gap-4 text-sm text-[#454B49]">
                    <span>{photo.caption}</span>
                    <span className="text-[11px] uppercase tracking-[0.1em] text-[#75523D] shrink-0">
                      {photo.category}
                    </span>
                  </figcaption>
                </figure>
              );
            })}
          </div>

          <div className="mt-16 pt-10 border-t border-[#2C3232]/15 flex flex-wrap items-center justify-between gap-6">
            <p className="text-sm text-[#454B49]">
              Want to follow new builds and jobsite reels as they go up?
            </p>
            <BorderlessCTA
              label="FOLLOW PORT CARPENTRY ON FACEBOOK"
              href={BRAND.facebookUrl}
              className="text-[#263F35] hover:text-[#B87345]"
            />
          </div>
        </div>
      </section>

      {/* FULLSCREEN LIGHTBOX VIEWER */}
      {activePhoto && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Project photograph viewer"
          className="fixed inset-0 z-50 bg-black/92 text-white flex flex-col justify-between p-5 sm:p-8"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs tracking-[0.14em] uppercase text-[#C99A5B] tabular-nums">
              {lightboxIndex + 1} / {filteredPhotos.length} &middot; {activePhoto.category}
            </span>
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close photo viewer"
              className="bg-transparent border-none text-white hover:text-[#C99A5B] p-2 cursor-pointer"
            >
              <X className="w-7 h-7" />
            </button>
          </div>

          <div className="flex-1 flex items-center justify-center my-4 overflow-hidden">
            <img
              src={activePhoto.src}
              alt={activePhoto.alt}
              className="max-h-[76vh] max-w-full object-contain"
            />
          </div>

          <div className="flex items-center justify-between gap-6 max-w-5xl mx-auto w-full">
            <button
              type="button"
              onClick={() =>
                setLightboxIndex(
                  (lightboxIndex - 1 + filteredPhotos.length) % filteredPhotos.length
                )
              }
              aria-label="Previous photo"
              className="bg-transparent border-none text-white hover:text-[#C99A5B] p-2 cursor-pointer flex items-center gap-2 text-xs uppercase tracking-widest"
            >
              <ChevronLeft className="w-5 h-5" />
              <span>Prev</span>
            </button>

            <p className="text-sm sm:text-base text-center text-[#FAF7F0]/90">
              {activePhoto.caption}
            </p>

            <button
              type="button"
              onClick={() =>
                setLightboxIndex((lightboxIndex + 1) % filteredPhotos.length)
              }
              aria-label="Next photo"
              className="bg-transparent border-none text-white hover:text-[#C99A5B] p-2 cursor-pointer flex items-center gap-2 text-xs uppercase tracking-widest"
            >
              <span>Next</span>
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
