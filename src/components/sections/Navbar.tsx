import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, Menu, X } from 'lucide-react';
import { portfolioConfig } from '../../config/portfolioConfig';
import { SJMonogram } from '../ui/SJMonogram';
import { MagneticButton } from '../ui/MagneticButton';
import { handleResumeDownload } from '../../utils/resumeDownload';

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('home');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);

      const sections = portfolioConfig.navigation
        .map((item) => document.getElementById(item.id))
        .filter((el): el is HTMLElement => Boolean(el));

      const scrollPos = window.scrollY + 180;
      let current = 'home';
      for (const section of sections) {
        if (section.offsetTop <= scrollPos) {
          current = section.id;
        }
      }
      setActiveId(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const id = href.replace('#', '');
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-50 transition-all duration-500 ${
        scrolled ? 'px-4 pt-3 sm:px-6' : 'px-4 pt-5 sm:px-8'
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className={`mx-auto flex max-w-7xl items-center justify-between rounded-2xl px-4 py-3 transition-all duration-500 sm:px-6 ${
          scrolled
            ? 'luxury-glass border-[#38BDF8]/25 bg-[#0B0B0B]/85 shadow-[0_16px_40px_rgba(0,0,0,0.65)]'
            : 'border border-transparent bg-transparent'
        }`}
      >
        {/* Brand Monogram */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('#home');
          }}
          className="group flex items-center gap-3 focus-visible:outline-none"
          aria-label="Go to top"
        >
          <SJMonogram
            size={38}
            className="transition-transform duration-300 group-hover:scale-105"
          />
          <div className="hidden flex-col sm:flex">
            <span className="font-serif text-base font-semibold tracking-wider text-[#F5F5F5] transition-colors group-hover:text-[#E0F2FE]">
              {portfolioConfig.personal.name}
            </span>
            <span className="font-mono text-[10px] tracking-[0.22em] text-[#38BDF8] uppercase">
              Full Stack Engineer
            </span>
          </div>
        </a>

        {/* Desktop Links */}
        <ul className="hidden items-center gap-1 lg:flex">
          {portfolioConfig.navigation.map((item) => {
            const isActive = activeId === item.id;
            return (
              <li key={item.id}>
                <a
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.href);
                  }}
                  className={`relative px-3.5 py-2 text-xs font-medium tracking-[0.12em] uppercase transition-colors ${
                    isActive ? 'text-[#E0F2FE]' : 'text-[#A1A1AA] hover:text-[#F5F5F5]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="navActiveIndicator"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute right-3.5 bottom-0.5 left-3.5 h-[1.5px] bg-gradient-to-r from-transparent via-[#38BDF8] to-transparent"
                    />
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <MagneticButton
            onClick={handleResumeDownload}
            className="hidden items-center gap-2 rounded-full border border-[#38BDF8]/40 bg-gradient-to-r from-[#38BDF8]/15 to-[#E0F2FE]/10 px-4 py-2 text-xs font-semibold tracking-wider text-[#E0F2FE] uppercase transition-all hover:border-[#38BDF8] hover:bg-[#38BDF8]/25 hover:shadow-[0_0_24px_rgba(56,189,248,0.28)] sm:inline-flex"
          >
            <Download className="h-3.5 w-3.5 text-[#38BDF8]" />
            <span>Download CV</span>
          </MagneticButton>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#38BDF8]/25 bg-[#111111]/80 text-[#E0F2FE] transition-colors hover:border-[#38BDF8]/60 lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="luxury-glass mx-auto mt-2 max-w-7xl rounded-2xl p-5 lg:hidden"
          >
            <ul className="flex flex-col gap-1">
              {portfolioConfig.navigation.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(item.href);
                      }}
                      className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium tracking-wider uppercase transition-colors ${
                        isActive
                          ? 'bg-[#38BDF8]/12 text-[#E0F2FE]'
                          : 'text-[#A1A1AA] hover:bg-white/5 hover:text-[#F5F5F5]'
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive && <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8]" />}
                    </a>
                  </li>
                );
              })}
            </ul>
            <div className="mt-4 border-t border-white/10 pt-4">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  handleResumeDownload();
                }}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#38BDF8] to-[#8B5CF6] px-5 py-3 text-xs font-bold tracking-widest text-[#03040B] uppercase"
              >
                <Download className="h-4 w-4" />
                <span>Download CV</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
