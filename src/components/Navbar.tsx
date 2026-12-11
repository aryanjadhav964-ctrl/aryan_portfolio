'use client';

import { useState } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

export type TabletAppId = 'resume' | 'marketing' | 'android' | 'coming-soon' | null;

interface NavLink {
  label: string;
  href: string;
  openApp?: TabletAppId;
}

const navLinks: NavLink[] = [
  { label: 'Home', href: '#home' },
  { label: 'Projects', href: '#projects', openApp: null },
  { label: 'Android Apps', href: '#projects', openApp: 'android' },
  { label: 'Digital Marketing', href: '#projects', openApp: 'marketing' },
  { label: 'Resume', href: '#projects', openApp: 'resume' },
];

export function dispatchTabletAppOpen(app: TabletAppId) {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('aryan-os:open', { detail: { app } }));
  }
}

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollY } = useScroll();
  const navTop = useTransform(scrollY, [0, 36], [52, 16]);

  const handleNav = (
    e: React.MouseEvent<HTMLElement>,
    href: string,
    openApp?: TabletAppId
  ) => {
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
    if (openApp !== undefined) {
      dispatchTabletAppOpen(openApp);
    }
    setMenuOpen(false);
  };

  return (
    <>
      {/* Top Announcement Strip */}
      <div className="relative z-50 w-full h-9 bg-[#0B0F19] border-b border-white/10 font-jakarta">
        <div className="h-full max-w-6xl mx-auto px-3 sm:px-4 flex items-center justify-center">
          <a
            href="#projects"
            onClick={(e) => handleNav(e, '#projects', 'resume')}
            className="text-[11px] sm:text-xs font-medium tracking-tight text-slate-200 hover:text-white transition-colors truncate text-center"
          >
            <span>Android Developer &amp; AI Builder</span>
            <span className="mx-1.5 text-slate-500">·</span>
            <span className="hidden sm:inline">Open to Internships &amp; Freelance Projects</span>
            <span className="sm:hidden">Open to Work</span>
            <span className="mx-1.5 text-slate-500">·</span>
            <span className="text-[#6EE7B7] font-semibold hover:underline underline-offset-2">
              View Resume →
            </span>
          </a>
        </div>
      </div>

      {/* Floating Pill Navbar */}
      <motion.header
        style={{ top: navTop }}
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="fixed inset-x-0 z-50 px-3 sm:px-4 pointer-events-none font-jakarta"
      >
        <div className="max-w-5xl mx-auto pointer-events-auto">
          <div className="px-4 sm:px-5 py-2.5 bg-white/95 backdrop-blur-md rounded-full shadow-lg border border-white/50 flex items-center justify-between gap-3">
            {/* Left: Minimal geometric emblem + bold wordmark */}
            <a
              href="#home"
              onClick={(e) => handleNav(e, '#home')}
              className="flex items-center gap-2.5 group shrink-0"
            >
              <span
                className="w-8 h-8 rounded-full bg-[#0B0F19] flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform"
                aria-hidden="true"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M12 3L4 20H8.5L12 12L15.5 20H20L12 3Z" fill="#FFFFFF" />
                  <circle cx="12" cy="17.5" r="2" fill="#4ADE80" />
                </svg>
              </span>
              <span className="font-bold text-[15px] sm:text-base tracking-tight text-[#0B0F19]">
                Aryan<span className="text-emerald-600">.dev</span>
              </span>
            </a>

            {/* Center Links (desktop) */}
            <nav
              className="hidden md:flex items-center gap-5 lg:gap-7"
              aria-label="Main navigation"
            >
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleNav(e, link.href, link.openApp)}
                  className="text-sm font-medium text-slate-700 hover:text-slate-950 transition-colors whitespace-nowrap"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* Right CTA Pill + Mobile Menu Toggle */}
            <div className="flex items-center gap-2 shrink-0">
              <a
                href="#contact"
                onClick={(e) => handleNav(e, '#contact')}
                className="hidden sm:inline-flex items-center justify-center bg-[#0B0F19] text-white text-sm font-medium px-4 py-2 rounded-full hover:bg-slate-800 transition-colors whitespace-nowrap"
              >
                Contact Me
              </a>

              <button
                type="button"
                onClick={() => setMenuOpen((prev) => !prev)}
                className="md:hidden w-9 h-9 rounded-full flex items-center justify-center text-slate-800 hover:bg-slate-100 transition-colors"
                aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={menuOpen}
              >
                {menuOpen ? <X size={19} /> : <Menu size={19} />}
              </button>
            </div>
          </div>

          {/* Mobile Menu Drawer */}
          <AnimatePresence>
            {menuOpen && (
              <motion.div
                initial={{ opacity: 0, y: -10, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.98 }}
                transition={{ duration: 0.18, ease: 'easeOut' }}
                className="mt-2.5 p-3 bg-white/95 backdrop-blur-md rounded-3xl shadow-xl border border-white/50 md:hidden"
              >
                <div className="flex flex-col gap-1">
                  {navLinks.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      onClick={(e) => handleNav(e, link.href, link.openApp)}
                      className="px-4 py-2.5 rounded-2xl text-sm font-medium text-slate-700 hover:text-slate-950 hover:bg-slate-100/80 transition-colors"
                    >
                      {link.label}
                    </a>
                  ))}
                  <a
                    href="#contact"
                    onClick={(e) => handleNav(e, '#contact')}
                    className="mt-2 sm:hidden flex items-center justify-center bg-[#0B0F19] text-white text-sm font-medium px-4 py-2.5 rounded-full hover:bg-slate-800 transition-colors"
                  >
                    Contact Me
                  </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.header>
    </>
  );
}
