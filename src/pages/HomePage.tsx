import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  AUTHENTIC_GALLERY,
  BRAND,
  OWNER_STORY,
  SUPPORTING_VISUALS,
  VERIFIED_SERVICES,
} from '../data/portCarpentry';
import { BorderlessCTA } from '../components/BorderlessCTA';

gsap.registerPlugin(ScrollTrigger);

export const HomePage: React.FC = () => {
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !rootRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 28,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.to('.hero-parallax-bg', {
        yPercent: 12,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero-section',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.utils.toArray<HTMLElement>('.scroll-reveal').forEach((el) => {
        gsap.from(el, {
          y: 30,
          opacity: 0,
          duration: 0.8,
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

  const horizontalPhotos = AUTHENTIC_GALLERY.filter((p) =>
    ['tool-trailer', 'bosch-router', 'makita-pt', 'trailer-miter', 'glulam-beams', 'timber-roof-lift'].includes(p.id)
  );

  return (
    <div ref={rootRef} className="w-full">
      {/* 1. FULL-BLEED CINEMATIC HERO (Extends behind transparent navbar) */}
      <section className="hero-section relative min-h-[100svh] flex items-end pb-16 lg:pb-24 pt-32 overflow-hidden bg-[#1B2E26]">
        <img
          src={SUPPORTING_VISUALS.heroTimber.src}
          alt={SUPPORTING_VISUALS.heroTimber.alt}
          className="hero-parallax-bg absolute inset-0 w-full h-[112%] -top-[6%] object-cover object-center"
        />
        {/* Local contrast scrim — keeps timber & daylight visible */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/45 to-black/20"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/35"
        />

        <div className="relative z-10 w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
            {/* Editorial Headline & Bio */}
            <div className="lg:col-span-8 text-white">
              <p className="hero-stagger text-xs sm:text-sm font-semibold tracking-[0.16em] uppercase text-[#C99A5B] mb-5">
                {BRAND.shortLocation} &middot; {BRAND.category}
              </p>

              <h1 className="hero-stagger font-display font-extrabold text-[clamp(2.6rem,5.4vw,4.75rem)] leading-[1.03] tracking-tight text-white max-w-3xl">
                Good Woodwork.
                <br />
                No Fancy Nonsense.
              </h1>

              <p className="hero-stagger mt-6 text-base sm:text-lg text-[#FAF7F0]/90 max-w-xl leading-relaxed font-normal">
                Just a goofy carpenter who enjoys building things with his hands. Take a look at the real framing, decks, cabinetry, and shop work coming out of Longview—and say hello.
              </p>

              <div className="hero-stagger mt-9 flex flex-wrap items-center gap-8">
                <BorderlessCTA
                  label="EXPLORE THE WORK"
                  to="/about#gallery"
                  className="text-white hover:text-[#C99A5B]"
                />
                <BorderlessCTA
                  label="GET IN TOUCH"
                  to="/contact"
                  className="text-[#C99A5B] hover:text-white"
                />
              </div>
            </div>

            {/* Real Facebook Workshop Video Anchor */}
            <div className="lg:col-span-4 hero-stagger hidden sm:block">
              <div className="max-w-[270px] ml-auto">
                <div className="aspect-[3/4] overflow-hidden bg-black/40">
                  <video
                    src={BRAND.workshopVideoSrc}
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="metadata"
                    aria-label="Authentic Port Carpentry circular saw and router work clip"
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="mt-2.5 text-xs text-[#FAF7F0]/75 tracking-wide">
                  Real jobsite footage &middot; DeWalt saw &amp; Bosch router
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. REAL OWNER INTRODUCTION (Split-Screen Warm Ivory) */}
      <section className="bg-[#FAF7F0] text-[#2C3232] py-20 lg:py-32">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Large Uncropped Owner Portrait */}
            <div className="lg:col-span-5 scroll-reveal">
              <div className="reveal-frame aspect-square w-full max-w-[520px]">
                <img
                  src={BRAND.ownerPortraitSrc}
                  alt="Authentic portrait of the carpenter behind Port Carpentry in Longview, Washington"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <p className="mt-3 text-xs text-[#454B49]">
                Official Port Carpentry portrait &middot; Taken on a Longview jobsite
              </p>
            </div>

            {/* Owner Storytelling */}
            <div className="lg:col-span-7 scroll-reveal">
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#B87345] mb-4">
                The Carpenter Behind the Saw
              </p>
              <h2 className="font-display font-bold text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.12] text-[#2C3232] max-w-2xl">
                “{BRAND.shortBio}”
              </h2>
              <p className="mt-6 text-base sm:text-lg text-[#454B49] leading-relaxed max-w-2xl">
                {OWNER_STORY.portraitStory}
              </p>
              <p className="mt-4 text-base text-[#454B49] leading-relaxed max-w-2xl">
                Port Carpentry isn’t a stiff corporate contractor with a fleet of matching sedans. It’s one Longview carpenter with a dialed-in tool trailer, an honest work ethic, and a genuine love for framing timber, rebuilding decks, and fitting clean woodwork.
              </p>

              <div className="mt-10 pt-8 border-t border-[#2C3232]/15 flex flex-wrap items-center gap-8">
                <BorderlessCTA
                  label="MEET THE CARPENTER"
                  to="/about"
                  className="text-[#263F35] hover:text-[#B87345]"
                />
                <BorderlessCTA
                  label="MESSAGE PORT CARPENTRY"
                  href={BRAND.facebookUrl}
                  className="text-[#75523D] hover:text-[#B87345]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. VERIFIED CARPENTRY SERVICES OVERVIEW (Natural Cream — Zero Cards, Hairline Rows) */}
      <section className="bg-[#F1EBDD] text-[#2C3232] py-20 lg:py-32">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 border-b border-[#2C3232]/15 scroll-reveal">
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#75523D] mb-3">
                Verified Work from Port Carpentry
              </p>
              <h2 className="font-display font-bold text-[clamp(2rem,3.5vw,3rem)] leading-[1.12] text-[#2C3232]">
                What Gets Built on the Jobsite
              </h2>
            </div>
            <BorderlessCTA
              label="EXPLORE THE CARPENTRY"
              to="/carpentry"
              className="text-[#263F35] hover:text-[#B87345]"
            />
          </div>

          <div>
            {VERIFIED_SERVICES.map((service, index) => (
              <article
                key={service.slug}
                className="scroll-reveal py-12 lg:py-16 border-b border-[#2C3232]/15 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
              >
                <div
                  className={`lg:col-span-6 ${
                    index % 2 === 1 ? 'lg:order-2' : ''
                  }`}
                >
                  <div className="reveal-frame aspect-[4/3] w-full">
                    <img
                      src={service.primaryImage}
                      alt={service.primaryAlt}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                <div
                  className={`lg:col-span-6 ${
                    index % 2 === 1 ? 'lg:order-1' : ''
                  }`}
                >
                  <span className="font-display font-bold text-sm tracking-[0.14em] text-[#B87345] tabular-nums">
                    {service.number}
                  </span>
                  <h3 className="mt-2 font-display font-bold text-2xl sm:text-3xl text-[#2C3232]">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm font-medium text-[#75523D]">
                    {service.subtitle}
                  </p>
                  <p className="mt-4 text-base text-[#454B49] leading-relaxed max-w-xl">
                    {service.description}
                  </p>
                  <div className="mt-7">
                    <BorderlessCTA
                      label="DISCOVER THE WORK"
                      to={`/carpentry#${service.slug}`}
                      className="text-[#263F35] hover:text-[#B87345]"
                    />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. TOOLS, TRAILER & WORK IN PROGRESS HORIZONTAL SEQUENCE (Deep Forest Green) */}
      <section className="bg-[#263F35] text-[#FAF7F0] py-20 lg:py-28 overflow-hidden">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 mb-12 scroll-reveal">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#C99A5B] mb-3">
                Tools &amp; Trailer Culture
              </p>
              <h2 className="font-display font-bold text-[clamp(2rem,3.4vw,3rem)] leading-[1.12] text-white">
                “Fawk man 4 of those worm drives is a FLEX!”
              </h2>
            </div>
            <div className="lg:col-span-5 lg:text-right">
              <p className="text-sm sm:text-base text-[#F1EBDD]/85 mb-5 lg:ml-auto max-w-md">
                Authentic frames straight from Port Carpentry’s enclosed trailer, saw horses, and Pacific Northwest builds.
              </p>
              <BorderlessCTA
                label="SEE THE PROJECTS"
                to="/about#gallery"
                className="text-[#C99A5B] hover:text-white"
              />
            </div>
          </div>
        </div>

        {/* Open Horizontal Image Sequence */}
        <div className="horizontal-strip flex gap-6 overflow-x-auto px-5 sm:px-8 lg:px-12 pb-4 snap-x snap-mandatory">
          {horizontalPhotos.map((item) => (
            <figure
              key={item.id}
              className="snap-start shrink-0 w-[78vw] sm:w-[46vw] lg:w-[31vw] m-0"
            >
              <div className="reveal-frame aspect-[4/5] w-full bg-[#1B2E26]">
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="mt-3 text-sm text-[#F1EBDD]/85 leading-snug">
                {item.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* 5. LONGVIEW, WASHINGTON PRESENCE & PROJECT ENQUIRY CTA */}
      <section className="relative bg-[#75523D] text-[#FAF7F0] overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-6 relative min-h-[340px] lg:min-h-[520px]">
            <img
              src={SUPPORTING_VISUALS.longviewRegion.src}
              alt={SUPPORTING_VISUALS.longviewRegion.alt}
              loading="lazy"
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-4 left-5 bg-black/55 px-3 py-1 text-[11px] tracking-wide text-white/90">
              {SUPPORTING_VISUALS.longviewRegion.note}
            </div>
          </div>

          <div className="lg:col-span-6 px-6 sm:px-12 lg:px-16 py-16 lg:py-24 flex flex-col justify-center scroll-reveal">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#C99A5B] mb-4">
              {BRAND.location} &middot; {BRAND.postalCode}
            </p>
            <h2 className="font-display font-bold text-[clamp(2rem,3.4vw,3rem)] leading-[1.12] text-white max-w-lg">
              Got a framing job, deck rebuild, or wood project in mind?
            </h2>
            <p className="mt-5 text-base text-[#FAF7F0]/90 leading-relaxed max-w-lg">
              No sales department, no automated runaround. Drop a message directly on Port Carpentry’s official Facebook page or send over your project details.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-8">
              <BorderlessCTA
                label="MESSAGE PORT CARPENTRY"
                href={BRAND.facebookUrl}
                className="text-white hover:text-[#C99A5B]"
              />
              <BorderlessCTA
                label="START A PROJECT"
                to="/contact"
                className="text-[#C99A5B] hover:text-white"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
