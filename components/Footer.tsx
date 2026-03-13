'use client';

import { motion } from 'framer-motion';
import { Heart, Instagram, Facebook, Twitter, ExternalLink } from 'lucide-react';
import Image from 'next/image';

const sections = [
  {
    title: 'ANMI',
    links: [
      { label: 'Sobre ANMI', href: '#sobre-anmi' },
      { label: 'Herramientas', href: '#herramientas' },
      { label: 'Regiones del Perú', href: '#regiones' },
      { label: 'OMS & MINSA', href: '#institucional' },
    ],
  },
  {
    title: 'Recursos',
    links: [
      { label: 'MINSA Perú', href: 'https://www.gob.pe/minsa', external: true },
      { label: 'OMS Nutrición', href: 'https://www.who.int/es/health-topics/infant-feeding', external: true },
      { label: 'ENDES 2022', href: 'https://www.inei.gob.pe', external: true },
      { label: 'SAMU 106', href: 'tel:106' },
    ],
  },
  {
    title: 'Emergencias',
    links: [
      { label: '📞 SAMU: 106', href: 'tel:106' },
      { label: '🚒 Bomberos: 116', href: 'tel:116' },
      { label: '👮 PNP: 105', href: 'tel:105' },
      { label: '🏥 MINSA: 113', href: 'tel:113' },
    ],
  },
];

export default function Footer() {
  const scrollTo = (href: string) => {
    if (href.startsWith('#')) {
      document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-gray-900 text-gray-300">
      {/* Top wave */}
      <div className="overflow-hidden leading-[0]">
        <svg viewBox="0 0 1440 60" className="w-full" style={{ background: '#EDF7F2' }}>
          <path d="M0,40 C360,80 1080,0 1440,40 L1440,60 L0,60 Z" fill="#111827" />
        </svg>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        {/* Top row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 mb-10">
          {/* Brand */}
          <div className="col-span-2 sm:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl overflow-hidden bg-white flex-shrink-0">
                <Image src="/anmi.png" alt="ANMI logo" width={40} height={40} className="object-cover w-full h-full" />
              </div>
              <span className="font-black text-2xl text-white">
                <span style={{ color: '#FF8C42' }}>AN</span>
                <span style={{ color: '#4CAF82' }}>MI</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed text-gray-400 mb-5">
              Asistente Nutricional Materno Infantil. Orientación gratuita y accesible para las
              madres del Perú.
            </p>
            <div className="flex gap-3">
              {[
                { icon: <Instagram size={16} />, label: 'Instagram' },
                { icon: <Facebook size={16} />, label: 'Facebook' },
                { icon: <Twitter size={16} />, label: 'Twitter' },
              ].map((s) => (
                <button
                  key={s.label}
                  aria-label={s.label}
                  className="w-9 h-9 rounded-lg bg-gray-800 hover:bg-primary hover:text-white transition-all flex items-center justify-center text-gray-400"
                >
                  {s.icon}
                </button>
              ))}
            </div>
          </div>

          {/* Links */}
          {sections.map((section) => (
            <div key={section.title}>
              <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
                {section.title}
              </h4>
              <ul className="space-y-2.5">
                {section.links.map((link) => (
                  <li key={link.label}>
                    {'external' in link && link.external ? (
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-gray-400 hover:text-primary transition-colors flex items-center gap-1"
                      >
                        {link.label}
                        <ExternalLink size={10} />
                      </a>
                    ) : link.href.startsWith('tel:') ? (
                      <a
                        href={link.href}
                        className="text-sm text-gray-400 hover:text-primary transition-colors"
                      >
                        {link.label}
                      </a>
                    ) : (
                      <button
                        onClick={() => scrollTo(link.href)}
                        className="text-sm text-gray-400 hover:text-primary transition-colors text-left"
                      >
                        {link.label}
                      </button>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-sm text-gray-500 text-center sm:text-left">
              <p>
                Desarrollado con <Heart size={12} className="inline text-primary" fill="#FF8C42" /> por{' '}
                <span className="text-white font-semibold">ELAINE corp</span>{' '}
                &copy; {new Date().getFullYear()}
              </p>
            </div>
            <div className="flex items-center gap-4">
              {[
                { label: 'MINSA', color: '#D32F2F', href: 'https://www.gob.pe/minsa' },
                { label: 'OMS', color: '#2196F3', href: 'https://www.who.int' },
              ].map((badge) => (
                <a
                  key={badge.label}
                  href={badge.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-black px-3 py-1 rounded-full hover:opacity-80 transition-opacity"
                  style={{ background: badge.color + '22', color: badge.color, border: `1px solid ${badge.color}44` }}
                >
                  {badge.label}
                </a>
              ))}
            </div>
            <p className="text-xs text-gray-600 text-center">
              Información con fines educativos. No reemplaza consulta médica.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
