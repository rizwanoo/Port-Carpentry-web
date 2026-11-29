import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X } from 'lucide-react';
import { BRAND } from '../data/portCarpentry';
import { BorderlessCTA } from './BorderlessCTA';

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownTimerRef = useRef<number | null>(null);
  const dropdownContainerRef = useRef<HTMLDivElement | null>(null);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close mobile menu and dropdown on route change
  useEffect(() => {
    setMobileOpen(false);
    setDropdownOpen(false);
  }, [location.pathname, location.hash]);

  // Close dropdown on Escape key or outside click
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDropdownOpen(false);
        setMobileOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (
        dropdownContainerRef.current &&
        !dropdownContainerRef.current.contains(e.target as Node)
      ) {
        setDropdownOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  const openDropdown = () => {
    if (dropdownTimerRef.current) {
      window.clearTimeout(dropdownTimerRef.current);
      dropdownTimerRef.current = null;
    }
    setDropdownOpen(true);
  };

  const scheduleCloseDropdown = () => {
    if (dropdownTimerRef.current) {
      window.clearTimeout(dropdownTimerRef.current);
    }
    dropdownTimerRef.current = window.setTimeout(() => {
      setDropdownOpen(false);
    }, 180);
  };

  const isLightHeader = scrolled || mobileOpen;

  const navLinkClass = (active: boolean) =>
    `relative py-2 text-[13px] font-semibold tracking-[0.11em] uppercase whitespace-nowrap shrink-0 transition-colors duration-200 ${
      isLightHeader
        ? active
          ? 'text-[#B87345]'
          : 'text-[#2C3232] hover:text-[#B87345]'
        : active
        ? 'text-[#C99A5B]'
        : 'text-white/95 hover:text-[#C99A5B]'
    }`;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isLightHeader
          ? 'bg-[#FAF7F0]/95 backdrop-blur-md border-b border-[#2C3232]/12 text-[#2C3232]'
          : 'bg-gradient-to-b from-black/55 via-black/25 to-transparent text-white'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 h-20 lg:h-24 flex items-center justify-between gap-6">
        {/* Zone 1: Large Prominent Original Port Carpentry Logo + Brand */}
        <Link
          to="/"
          className="flex items-center gap-3.5 shrink-0 whitespace-nowrap group focus-visible:outline-2 focus-visible:outline-[#B87345] focus-visible:outline-offset-4"
          aria-label="Port Carpentry Home"
        >
          <img
            src={BRAND.logoSrc}
            alt="Port Carpentry official brand portrait logo"
            className="w-11 h-11 lg:w-14 lg:h-14 object-cover object-top shrink-0 transition-transform duration-300 group-hover:scale-[1.03]"
          />
          <span className="font-display font-extrabold text-lg lg:text-xl tracking-tight whitespace-nowrap shrink-0">
            PORT CARPENTRY
          </span>
        </Link>

        {/* Zone 2: Horizontal Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7 xl:gap-9"
        >
          <Link to="/" className={navLinkClass(location.pathname === '/')}>
            HOME
          </Link>

          {/* Carpentry link with persistent hover/keyboard dropdown */}
          <div
            ref={dropdownContainerRef}
            className="relative"
            onMouseEnter={openDropdown}
            onMouseLeave={scheduleCloseDropdown}
          >
            <div className="flex items-center gap-1">
              <Link
                to="/carpentry"
                className={navLinkClass(location.pathname === '/carpentry')}
              >
                CARPENTRY
              </Link>
              <button
                type="button"
                aria-expanded={dropdownOpen}
                aria-haspopup="true"
                aria-label="Toggle carpentry submenu"
                onClick={() => setDropdownOpen((prev) => !prev)}
                className={`p-1 bg-transparent border-none cursor-pointer transition-transform duration-200 ${
                  isLightHeader ? 'text-[#2C3232]' : 'text-white'
                } ${dropdownOpen ? 'rotate-180' : ''}`}
              >
                <ChevronDown className="w-3.5 h-3.5" />
              </button>
            </div>

            {dropdownOpen && (
              <div
                role="menu"
                onMouseEnter={openDropdown}
                onMouseLeave={scheduleCloseDropdown}
                className="absolute left-0 top-full pt-3 min-w-[270px] z-50"
              >
                <div className="bg-[#FAF7F0] text-[#2C3232] border-t-2 border-[#B87345] shadow-lg py-4 px-5 flex flex-col gap-3">
                  <Link
                    role="menuitem"
                    to="/carpentry#framing-timber"
                    className="text-sm font-medium text-[#2C3232] hover:text-[#B87345] whitespace-nowrap transition-colors"
                  >
                    Structural Framing & Timber
                  </Link>
                  <Link
                    role="menuitem"
                    to="/carpentry#decks-exterior"
                    className="text-sm font-medium text-[#2C3232] hover:text-[#B87345] whitespace-nowrap transition-colors"
                  >
                    Decks & Exterior Woodwork
                  </Link>
                  <Link
                    role="menuitem"
                    to="/carpentry#cabinetry-finishing"
                    className="text-sm font-medium text-[#2C3232] hover:text-[#B87345] whitespace-nowrap transition-colors"
                  >
                    Cabinetry & Shop Finishing
                  </Link>
                  <Link
                    role="menuitem"
                    to="/carpentry#millwork-tools"
                    className="text-sm font-medium text-[#2C3232] hover:text-[#B87345] whitespace-nowrap transition-colors"
                  >
                    Breakdown, Routing & Tools
                  </Link>
                </div>
              </div>
            )}
          </div>

          <Link
            to="/about#gallery"
            className={navLinkClass(
              location.pathname === '/about' && location.hash === '#gallery'
            )}
          >
            PROJECTS
          </Link>

          <Link
            to="/about"
            className={navLinkClass(
              location.pathname === '/about' && location.hash !== '#gallery'
            )}
          >
            ABOUT
          </Link>

          <Link
            to="/contact"
            className={navLinkClass(location.pathname === '/contact')}
          >
            CONTACT
          </Link>
        </nav>

        {/* Zone 3: Single Primary Action CTA + Mobile Menu Button */}
        <div className="flex items-center gap-4 shrink-0">
          <div className="hidden lg:block">
            <BorderlessCTA
              label="GET IN TOUCH"
              to="/contact"
              className={
                isLightHeader
                  ? 'text-[#263F35] hover:text-[#B87345]'
                  : 'text-white hover:text-[#C99A5B]'
              }
            />
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className={`lg:hidden p-2 bg-transparent border-none cursor-pointer focus-visible:outline-2 focus-visible:outline-[#B87345] ${
              isLightHeader ? 'text-[#2C3232]' : 'text-white'
            }`}
          >
            {mobileOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#FAF7F0] text-[#2C3232] border-t border-[#2C3232]/10 px-6 py-8">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-5">
            <Link
              to="/"
              className="font-display font-bold text-2xl text-[#2C3232] hover:text-[#B87345]"
            >
              Home
            </Link>
            <Link
              to="/carpentry"
              className="font-display font-bold text-2xl text-[#2C3232] hover:text-[#B87345]"
            >
              Carpentry Services
            </Link>
            <Link
              to="/about#gallery"
              className="font-display font-bold text-2xl text-[#2C3232] hover:text-[#B87345]"
            >
              Project Gallery
            </Link>
            <Link
              to="/about"
              className="font-display font-bold text-2xl text-[#2C3232] hover:text-[#B87345]"
            >
              About the Carpenter
            </Link>
            <Link
              to="/contact"
              className="font-display font-bold text-2xl text-[#2C3232] hover:text-[#B87345]"
            >
              Contact & Enquiries
            </Link>

            <div className="pt-4 border-t border-[#2C3232]/15 flex flex-col items-start gap-3">
              <BorderlessCTA
                label="MESSAGE PORT CARPENTRY"
                href={BRAND.facebookUrl}
                className="text-[#263F35] hover:text-[#B87345]"
              />
              <span className="text-xs text-[#454B49]">
                Longview, Washington · 98632
              </span>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
