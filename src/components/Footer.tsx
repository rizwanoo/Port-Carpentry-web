import React from 'react';
import { Link } from 'react-router-dom';
import { BRAND } from '../data/portCarpentry';
import { BorderlessCTA } from './BorderlessCTA';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#263F35] text-[#FAF7F0] border-t border-white/10">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
          {/* Brand Identity + Large Logo */}
          <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col xl:flex-row items-start gap-6">
            <img
              src={BRAND.logoSrc}
              alt="Port Carpentry official portrait logo"
              className="w-24 h-24 sm:w-28 sm:h-28 object-cover object-top shrink-0"
              loading="lazy"
            />
            <div>
              <h2 className="font-display font-extrabold text-2xl tracking-tight text-white">
                PORT CARPENTRY
              </h2>
              <p className="mt-2 text-sm text-[#F1EBDD]/85 max-w-sm leading-relaxed">
                “{BRAND.shortBio}”
              </p>
              <p className="mt-3 text-xs tracking-[0.08em] uppercase text-[#C99A5B] font-semibold">
                Longview, Washington, USA · 98632
              </p>
            </div>
          </div>

          {/* Four-Page Navigation Mirror */}
          <div className="lg:col-span-3">
            <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#C99A5B] mb-4">
              Explore
            </p>
            <ul className="space-y-3 text-sm font-medium text-[#FAF7F0]/90 list-none p-0 m-0">
              <li>
                <Link to="/" className="hover:text-[#C99A5B] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/carpentry" className="hover:text-[#C99A5B] transition-colors">
                  Carpentry Services
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#C99A5B] transition-colors">
                  About the Carpenter
                </Link>
              </li>
              <li>
                <Link to="/about#gallery" className="hover:text-[#C99A5B] transition-colors">
                  Project Gallery
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#C99A5B] transition-colors">
                  Contact & Enquiries
                </Link>
              </li>
            </ul>
          </div>

          {/* Direct Contact */}
          <div className="lg:col-span-4">
            <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#C99A5B] mb-4">
              Direct Contact
            </p>
            <p className="text-sm text-[#F1EBDD]/85 leading-relaxed mb-5">
              Reach out directly on Port Carpentry’s official Facebook page to talk shop, share project photos, or say hello.
            </p>
            <div className="flex flex-col items-start gap-3">
              <BorderlessCTA
                label="MESSAGE PORT CARPENTRY"
                href={BRAND.facebookUrl}
                className="text-white hover:text-[#C99A5B]"
              />
              <BorderlessCTA
                label="START A PROJECT BRIEF"
                to="/contact"
                className="text-[#C99A5B] hover:text-white"
              />
            </div>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-white/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#F1EBDD]/70">
          <span>
            &copy; {new Date().getFullYear()} Port Carpentry · Longview, Washington 98632
          </span>
          <span>
            Carpentry · Pacific Northwest ·{' '}
            <a
              href={BRAND.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4 hover:text-[#C99A5B]"
            >
              Official Facebook Page
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
};
