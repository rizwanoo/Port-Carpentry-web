import React, { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Pause, Play } from 'lucide-react';
import { BRAND, SUPPORTING_VISUALS, VERIFIED_SERVICES } from '../data/portCarpentry';
import { BorderlessCTA } from '../components/BorderlessCTA';

gsap.registerPlugin(ScrollTrigger);

export const CarpentryServicesPage: React.FC = () => {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const target = document.getElementById(location.hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, [location.hash]);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !rootRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.services-hero-item', {
        y: 26,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.utils.toArray<HTMLElement>('.service-chapter').forEach((el) => {
        gsap.from(el, {
          y: 34,
          opacity: 0,
          duration: 0.8,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 84%',
            once: true,
          },
        });
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const toggleVideo = () => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      videoRef.current.play().catch(() => {});
      setIsPlaying(true);
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  const sectionThemes = [
    { bg: 'bg-[#FAF7F0]', text: 'text-[#2C3232]', muted: 'text-[#454B49]', accent: 'text-[#B87345]' },
    { bg: 'bg-[#EAE9E3]', text: 'text-[#2C3232]', muted: 'text-[#454B49]', accent: 'text-[#75523D]' },
    { bg: 'bg-[#F1EBDD]', text: 'text-[#2C3232]', muted: 'text-[#454B49]', accent: 'text-[#263F35]' },
    { bg: 'bg-[#263F35]', text: 'text-[#FAF7F0]', muted: 'text-[#F1EBDD]/85', accent: 'text-[#C99A5B]' },
  ];

  return (
    <div ref={rootRef} className="w-full">
      {/* FULL-BLEED WORKSHOP HEADER BEHIND TRANSPARENT NAVBAR */}
      <section className="relative min-h-[72svh] flex items-end pb-16 lg:pb-24 pt-36 overflow-hidden bg-[#1B2E26]">
        <img
          src={SUPPORTING_VISUALS.workshopBench.src}
          alt={SUPPORTING_VISUALS.workshopBench.alt}
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/45 to-black/35"
        />

        <div className="relative z-10 max-w-[1440px] mx-auto w-full px-5 sm:px-8 lg:px-12 text-white">
          <p className="services-hero-item text-xs font-semibold tracking-[0.16em] uppercase text-[#C99A5B] mb-4">
            Carpentry Services &middot; {BRAND.shortLocation}
          </p>
          <h1 className="services-hero-item font-display font-extrabold text-[clamp(2.4rem,4.8vw,4.25rem)] leading-[1.06] max-w-3xl text-white">
            Honest Work, Documented Directly on the Jobsite.
          </h1>
          <p className="services-hero-item mt-5 text-base sm:text-lg text-[#FAF7F0]/90 max-w-2xl leading-relaxed">
            Every discipline below is backed directly by Port Carpentry’s real Pacific Northwest framing, decking, cabinet installation, and workshop reels—nothing padded or invented.
          </p>
          <p className="services-hero-item mt-3 text-xs text-[#FAF7F0]/65">
            Header backdrop: {SUPPORTING_VISUALS.workshopBench.note}. Project photography below is original Port Carpentry work.
          </p>
        </div>
      </section>

      {/* FOUR DISTINCT EDITORIAL SERVICE CHAPTERS */}
      {VERIFIED_SERVICES.map((service, idx) => {
        const theme = sectionThemes[idx % sectionThemes.length];
        const isDark = idx === 3;
        const isReversed = idx % 2 === 1;

        return (
          <section
            id={service.slug}
            key={service.slug}
            className={`${theme.bg} ${theme.text} py-20 lg:py-32 scroll-mt-24`}
          >
            <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 service-chapter">
              {/* Chapter Header Row */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-12 border-b border-current/15 items-end">
                <div className="lg:col-span-8">
                  <span className={`font-display font-bold text-sm tracking-[0.16em] ${theme.accent} tabular-nums`}>
                    {service.number} &middot; VERIFIED CAPABILITY
                  </span>
                  <h2 className="mt-3 font-display font-bold text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.1]">
                    {service.title}
                  </h2>
                </div>
                <div className="lg:col-span-4 lg:text-right">
                  <p className={`text-sm font-medium ${theme.muted}`}>
                    {service.subtitle}
                  </p>
                </div>
              </div>

              {/* Asymmetric Photography & Narrative */}
              <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
                {/* Primary & Secondary Asymmetric Photo Pair */}
                <div
                  className={`lg:col-span-7 grid grid-cols-1 sm:grid-cols-12 gap-6 items-end ${
                    isReversed ? 'lg:order-2' : ''
                  }`}
                >
                  <div className="sm:col-span-7">
                    <div className="reveal-frame aspect-[3/4] w-full">
                      <img
                        src={service.primaryImage}
                        alt={service.primaryAlt}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                  <div className="sm:col-span-5">
                    {service.slug === 'millwork-tools' ? (
                      <div>
                        <div className="relative aspect-[3/4] w-full overflow-hidden bg-black/30">
                          <video
                            ref={videoRef}
                            src={BRAND.workshopVideoSrc}
                            autoPlay
                            loop
                            muted
                            playsInline
                            preload="metadata"
                            aria-label="Port Carpentry real circular saw and Bosch router video"
                            className="w-full h-full object-cover"
                          />
                          <button
                            type="button"
                            onClick={toggleVideo}
                            aria-label={isPlaying ? 'Pause workshop reel' : 'Play workshop reel'}
                            className="absolute bottom-3 right-3 bg-black/65 text-white p-2.5 border-none cursor-pointer hover:bg-[#B87345] transition-colors"
                          >
                            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                          </button>
                        </div>
                        <p className={`mt-2.5 text-xs ${theme.muted}`}>
                          Authentic jobsite video clip &middot; Cut &amp; route workflow
                        </p>
                      </div>
                    ) : (
                      <div>
                        <div className="reveal-frame aspect-[4/5] w-full">
                          <img
                            src={service.secondaryImage}
                            alt={service.secondaryAlt}
                            loading="lazy"
                            className="w-full h-full object-cover"
                          />
                        </div>
                        {service.isSecondaryIllustrative && (
                          <p className={`mt-2 text-xs ${theme.muted}`}>
                            Illustrative woodworking joinery detail
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                {/* Narrative & Details */}
                <div
                  className={`lg:col-span-5 flex flex-col justify-between ${
                    isReversed ? 'lg:order-1' : ''
                  }`}
                >
                  <p className={`text-base sm:text-lg leading-relaxed ${theme.muted}`}>
                    {service.description}
                  </p>

                  <ul className="mt-8 space-y-4 border-t border-current/15 pt-6 list-none p-0 m-0">
                    {service.details.map((detail) => (
                      <li
                        key={detail}
                        className="text-sm sm:text-base font-medium flex items-baseline gap-3"
                      >
                        <span className={`${theme.accent} font-bold`} aria-hidden="true">
                          &mdash;
                        </span>
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>

                  {service.quote && (
                    <blockquote className="mt-8 pt-6 border-t border-current/15 italic text-base opacity-90 m-0">
                      “{service.quote}”
                    </blockquote>
                  )}

                  <div className="mt-9 flex flex-wrap items-center gap-7">
                    <BorderlessCTA
                      label="ENQUIRE ABOUT THIS WORK"
                      to="/contact"
                      className={
                        isDark
                          ? 'text-[#C99A5B] hover:text-white'
                          : 'text-[#263F35] hover:text-[#B87345]'
                      }
                    />
                    <BorderlessCTA
                      label="MESSAGE ON FACEBOOK"
                      href={BRAND.facebookUrl}
                      className={
                        isDark
                          ? 'text-white hover:text-[#C99A5B]'
                          : 'text-[#75523D] hover:text-[#B87345]'
                      }
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>
        );
      })}

      {/* HONEST SCOPE & NEXT STEP BAND */}
      <section className="bg-[#FAF7F0] text-[#2C3232] py-20 border-t border-[#2C3232]/12">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#B87345] mb-3">
              Straightforward Process
            </p>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#2C3232]">
              Not sure if your project fits? Send photos and ask directly.
            </h2>
            <p className="mt-3 text-base text-[#454B49]">
              Based in Longview, Washington (98632). Reach out on Facebook to check availability and talk through what you need built.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-8 shrink-0">
            <BorderlessCTA
              label="MESSAGE PORT CARPENTRY"
              href={BRAND.facebookUrl}
              className="text-[#263F35] hover:text-[#B87345]"
            />
            <BorderlessCTA
              label="START A PROJECT"
              to="/contact"
              className="text-[#75523D] hover:text-[#B87345]"
            />
          </div>
        </div>
      </section>
    </div>
  );
};
