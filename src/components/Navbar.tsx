import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { HachiLogo } from './HachiLogo';

interface NavbarProps {
  onAuthClick: (mode: 'login' | 'signup') => void;
  onNavigate?: () => void;
}

const NAV_LINKS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'menu', label: 'Menu', href: '#menu' },
  { id: 'popular', label: 'Most Popular', href: '#popular' },
  { id: 'story', label: 'Our Story', href: '#story' },
  { id: 'visit', label: 'Visit Us', href: '#visit' },
];

export const Navbar: React.FC<NavbarProps> = ({ onAuthClick, onNavigate }) => {
  const [activeId, setActiveId] = useState<string>('home');
  const [mobileOpen, setMobileOpen] = useState<boolean>(false);
  const [scrolled, setScrolled] = useState<boolean>(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_LINKS.map((link) => document.getElementById(link.id)).filter(
      Boolean
    ) as HTMLElement[];

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-30% 0px -50% 0px', threshold: [0.15, 0.4] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const handleLinkClick = (id: string, href: string) => {
    setActiveId(id);
    setMobileOpen(false);
    onNavigate?.();
    window.setTimeout(() => {
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 60);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-cream/92 backdrop-blur-md border-b border-espresso/10 shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="w-full px-4 sm:px-6 lg:px-8 py-3.5 relative flex items-center justify-between gap-4"
      >
        {/* Left: HACHI Logo (always visible on mobile, appears on scroll on desktop) */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home', '#home');
          }}
          className={`flex items-center gap-2 transition-opacity duration-300 ${
            scrolled ? 'opacity-100' : 'opacity-100 md:opacity-0 md:pointer-events-none'
          }`}
          aria-label="HACHI Home"
        >
          <HachiLogo variant="espresso" size="sm" />
          <span className="font-serif text-sm font-bold tracking-[0.18em] text-espresso">
            HACHI
          </span>
        </a>

        {/* Centered Navigation Links */}
        <ul className="hidden md:flex items-center gap-7 md:absolute md:left-1/2 md:-translate-x-1/2">
          {NAV_LINKS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <li key={item.id}>
                <a
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.id, item.href);
                  }}
                  className={`relative py-1 text-xs font-medium tracking-[0.04em] transition-colors whitespace-nowrap ${
                    isActive
                      ? 'text-terracotta font-semibold'
                      : 'text-espresso/85 hover:text-terracotta'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full bg-terracotta" />
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right Actions: Login & Sign Up on desktop, hamburger on mobile */}
        <div className="flex items-center gap-2 sm:gap-2.5 ml-auto">
          <button
            type="button"
            onClick={() => onAuthClick('login')}
            className="hidden md:inline-flex items-center rounded-full border border-espresso/30 bg-cream/70 px-4 py-1.5 text-xs font-semibold text-espresso hover:border-terracotta hover:text-terracotta transition-colors cursor-pointer"
          >
            Login
          </button>

          <button
            type="button"
            onClick={() => onAuthClick('signup')}
            className="hidden md:inline-flex items-center rounded-full bg-amber px-5 py-2 text-xs font-semibold text-cream shadow-sm hover:bg-terracotta transition-colors cursor-pointer"
          >
            Sign Up
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-espresso/20 text-espresso hover:border-terracotta transition-colors cursor-pointer"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="md:hidden mx-4 mb-3 rounded-2xl bg-cream border border-espresso/15 p-3 shadow-xl"
          >
            <ul className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      onClick={(e) => {
                        e.preventDefault();
                        handleLinkClick(item.id, item.href);
                      }}
                      className={`block px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-beige text-terracotta font-semibold'
                          : 'text-espresso hover:bg-beige/60'
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
            <div className="mt-3 pt-3 border-t border-espresso/10 flex items-center gap-2 md:hidden">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onAuthClick('login');
                }}
                className="flex-1 rounded-full border border-espresso/30 py-2.5 text-xs font-semibold text-espresso min-h-[40px]"
              >
                Login
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onAuthClick('signup');
                }}
                className="flex-1 rounded-full bg-amber py-2.5 text-xs font-semibold text-cream min-h-[40px]"
              >
                Sign Up
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
