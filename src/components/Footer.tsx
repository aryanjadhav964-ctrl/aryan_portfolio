'use client';

import { motion } from 'framer-motion';
import { Instagram, Linkedin, Heart } from 'lucide-react';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-slate-200/80 bg-[#F8FAFC] py-10 sm:py-12">
      <div className="section-container">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand */}
          <div className="flex items-center gap-2.5">
            <span
              className="w-8 h-8 rounded-full bg-[#0B0F19] flex items-center justify-center shadow-sm"
              aria-hidden="true"
            >
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M12 3L4 20H8.5L12 12L15.5 20H20L12 3Z" fill="#FFFFFF" />
                <circle cx="12" cy="17.5" r="2" fill="#4ADE80" />
              </svg>
            </span>
            <span className="font-bold text-lg text-[#0B0F19] tracking-tight">
              Aryan<span className="text-emerald-600">.dev</span>
            </span>
          </div>

          {/* Copyright */}
          <p className="text-slate-600 text-sm flex items-center gap-1.5">
            © {year} Aryan Jadhav. Made with{' '}
            <Heart size={13} className="text-emerald-600 fill-emerald-500" /> in India
          </p>

          {/* Social links */}
          <div className="flex items-center gap-3">
            <motion.a
              href="https://www.instagram.com/aryan_media_lab/"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="w-10 h-10 rounded-full border border-slate-200 bg-white flex items-center justify-center text-slate-600 hover:text-[#0B0F19] hover:border-emerald-400 transition-all duration-300 shadow-sm hover:shadow"
              aria-label="Instagram"
            >
              <Instagram size={18} />
            </motion.a>
            <motion.a
              href="https://www.linkedin.com/in/aryan-jadhav-a856612b6/"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="w-10 h-10 rounded-full border border-slate-200 bg-white flex items-center justify-center text-slate-600 hover:text-[#0B0F19] hover:border-emerald-400 transition-all duration-300 shadow-sm hover:shadow"
              aria-label="LinkedIn"
            >
              <Linkedin size={18} />
            </motion.a>
          </div>
        </div>
      </div>
    </footer>
  );
}
