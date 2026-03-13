'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Heart } from 'lucide-react';
import Image from 'next/image';

const navLinks = [
  { href: '#sobre-anmi', label: 'Sobre ANMI' },
  { href: '#herramientas', label: 'Herramientas' },
  { href: '#regiones', label: 'Regiones' },
  { href: '#institucional', label: 'OMS & MINSA' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <motion.nav
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-white/90 backdrop-blur-xl shadow-[0_2px_20px_rgba(255,140,66,0.15)] border-b border-primary-100'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <a
            href="#"
            onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            className="flex items-center gap-2 group"
          >
            <div className="w-9 h-9 rounded-xl overflow-hidden shadow-glow group-hover:scale-105 transition-transform flex-shrink-0">
              <Image src="/anmi.png" alt="ANMI logo" width={36} height={36} className="object-cover w-full h-full" />
            </div>
            <span className="font-black text-xl">
              <span style={{ color: '#FF8C42' }}>AN</span>
              <span style={{ color: '#4CAF82' }}>MI</span>
            </span>
          </a>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollTo(link.href)}
                className="px-4 py-2 rounded-lg text-sm font-medium text-gray-600 hover:text-primary hover:bg-primary-50 transition-all duration-200"
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-3">
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => {
                const btn = document.querySelector<HTMLButtonElement>('[aria-label="Abrir chat con ANMI"]');
                btn?.click();
              }}
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-white text-sm font-semibold shadow-glow/50 hover:shadow-glow transition-all"
              style={{ background: 'linear-gradient(135deg, #FF8C42, #E6721D)' }}
            >
              <Heart size={14} fill="white" />
              Habla con ANMI
            </motion.button>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMenuOpen((v) => !v)}
            className="md:hidden p-2 rounded-xl text-gray-600 hover:bg-primary-50 transition-colors"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile dropdown menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="fixed top-16 left-0 right-0 z-30 bg-white/95 backdrop-blur-xl border-b border-primary-100 shadow-card md:hidden"
          >
            <div className="max-w-6xl mx-auto px-4 py-4 flex flex-col gap-1">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => scrollTo(link.href)}
                  className="w-full text-left px-4 py-3 rounded-xl text-gray-700 font-medium hover:bg-primary-50 hover:text-primary transition-colors"
                >
                  {link.label}
                </button>
              ))}
              <button
                onClick={() => {
                  setMenuOpen(false);
                  const btn = document.querySelector<HTMLButtonElement>('[aria-label="Abrir chat con ANMI"]');
                  btn?.click();
                }}
                className="mt-2 w-full py-3 rounded-xl text-white font-semibold text-center"
                style={{ background: 'linear-gradient(135deg, #FF8C42, #E6721D)' }}
              >
                💛 Habla con ANMI
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
