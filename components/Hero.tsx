'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { Heart, Shield, Star, ChevronDown } from 'lucide-react';

const floatingBadges = [
  { icon: '🍼', label: 'Lactancia materna', top: '18%', left: '6%', delay: 0 },
  { icon: '🥦', label: 'Alimentación sana', top: '55%', left: '4%', delay: 0.3 },
  { icon: '📊', label: 'Guías OMS / MINSA', bottom: '20%', left: '8%', delay: 0.6 },
  { icon: '✨', label: '100% Gratuito', top: '12%', right: '5%', delay: 0.2 },
  { icon: '🇵🇪', label: 'Hecho para el Perú', top: '48%', right: '3%', delay: 0.5 },
];

export default function Hero() {
  const handleCTAClick = () => {
    const btn = document.querySelector<HTMLButtonElement>('[aria-label="Abrir chat con ANMI"]');
    btn?.click();
  };

  const scrollDown = () => {
    document.querySelector('#sobre-anmi')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16"
    >
      {/* Animated gradient background */}
      <div
        className="absolute inset-0 z-0"
        style={{
          background: 'linear-gradient(-45deg, #FFF4EC, #FFE8D4, #EDF7F2, #FFF9F4)',
          backgroundSize: '400% 400%',
          animation: 'gradient 10s ease infinite',
        }}
      />

      {/* Blob shapes */}
      <motion.div
        animate={{ scale: [1, 1.08, 1], rotate: [0, 10, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-8 left-[-80px] w-80 h-80 rounded-full opacity-30 z-0"
        style={{ background: 'radial-gradient(circle, #FF8C42, transparent)' }}
      />
      <motion.div
        animate={{ scale: [1, 1.1, 1], rotate: [0, -8, 0] }}
        transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        className="absolute bottom-0 right-[-60px] w-96 h-96 rounded-full opacity-20 z-0"
        style={{ background: 'radial-gradient(circle, #4CAF82, transparent)' }}
      />
      <motion.div
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-10 z-0"
        style={{ background: 'radial-gradient(circle, #FF8C42, transparent)' }}
      />

      {/* Floating badges - desktop only */}
      {floatingBadges.map((badge, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1, y: [0, -8, 0] }}
          transition={{
            opacity: { delay: 1 + badge.delay, duration: 0.5 },
            scale: { delay: 1 + badge.delay, duration: 0.5 },
            y: { delay: badge.delay, duration: 4 + i, repeat: Infinity, ease: 'easeInOut' },
          }}
          className="absolute hidden lg:flex items-center gap-2 bg-white/80 backdrop-blur-sm rounded-2xl px-3 py-2 shadow-card border border-white z-10"
          style={{ top: badge.top, bottom: badge.bottom, left: badge.left, right: badge.right }}
        >
          <span className="text-lg">{badge.icon}</span>
          <span className="text-xs font-semibold text-gray-700 whitespace-nowrap">{badge.label}</span>
        </motion.div>
      ))}

      {/* Main content */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-12 flex flex-col lg:flex-row items-center gap-12">
        {/* Left: Text */}
        <div className="flex-1 text-center lg:text-left">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm rounded-full px-4 py-2 text-sm font-semibold text-primary border border-primary-200 shadow-sm mb-6"
          >
            <Star size={14} fill="#FF8C42" />
            Asistente Nutricional para el Perú
            <Star size={14} fill="#FF8C42" />
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.7 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-black leading-tight mb-5"
          >
            Alimenta a tu bebé{' '}
            <span
              className="block gradient-text"
              style={{
                background: 'linear-gradient(135deg, #FF8C42 0%, #4CAF82 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              con confianza
            </span>
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="text-lg sm:text-xl text-gray-600 leading-relaxed mb-8 max-w-lg mx-auto lg:mx-0"
          >
            <strong className="text-primary">ANMI</strong> es tu asistente nutricional gratuito,
            diseñada para acompañar a las madres peruanas en la alimentación de sus bebés de{' '}
            <strong>0 a 2 años</strong>, basada en guías del{' '}
            <strong className="text-secondary">MINSA</strong> y la{' '}
            <strong className="text-secondary">OMS</strong>.
          </motion.p>

          {/* Trust indicators */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="flex flex-col sm:flex-row items-center gap-3 mb-8 justify-center lg:justify-start"
          >
            {[
              { icon: <Heart size={14} fill="#FF8C42" className="text-primary" />, text: '100% Gratuito' },
              { icon: <Shield size={14} className="text-secondary" />, text: 'Anónimo y privado' },
              { icon: <Star size={14} fill="#4CAF82" className="text-secondary" />, text: 'Basado en OMS/MINSA' },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-1.5 text-sm text-gray-600 font-medium bg-white/70 rounded-full px-3 py-1.5 border border-primary-100">
                {item.icon}
                {item.text}
              </div>
            ))}
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.5 }}
            className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
          >
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: '0 8px 32px rgba(255,140,66,0.5)' }}
              whileTap={{ scale: 0.97 }}
              onClick={handleCTAClick}
              className="flex items-center justify-center gap-2 px-8 py-4 rounded-2xl text-white font-bold text-lg shadow-glow"
              style={{ background: 'linear-gradient(135deg, #FF8C42 0%, #C45A0A 100%)' }}
            >
              <span className="text-xl">💬</span>
              Habla con ANMI
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => document.querySelector('#herramientas')?.scrollIntoView({ behavior: 'smooth' })}
              className="flex items-center justify-center gap-2 px-8 py-4 rounded-2xl font-bold text-lg bg-white/80 backdrop-blur text-gray-700 border-2 border-primary-200 hover:border-primary-400 transition-colors"
            >
              🔧 Ver herramientas
            </motion.button>
          </motion.div>
        </div>

        {/* Right: Image */}
        <motion.div
          initial={{ opacity: 0, x: 60, scale: 0.9 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.8, ease: 'easeOut' }}
          className="w-full max-w-sm lg:max-w-md xl:max-w-lg flex-shrink-0 relative"
        >
          {/* Decorative ring */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
            className="absolute inset-[-16px] rounded-full border-4 border-dashed border-primary-200 opacity-60 z-0"
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            className="absolute inset-[-32px] rounded-full border-2 border-dashed border-secondary opacity-30 z-0"
          />

          {/* Main image container */}
          <div className="relative z-10 rounded-[32px] overflow-hidden shadow-[0_20px_60px_rgba(255,140,66,0.3)] border-4 border-white">
            <Image
              src="https://images.unsplash.com/photo-1555252333-9f8e92e65df9?w=600&q=80&fit=crop"
              alt="Madre alimentando a su bebé"
              width={600}
              height={600}
              className="w-full h-auto object-cover"
              priority
            />
            {/* Overlay gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-primary/20 via-transparent to-transparent" />
          </div>

          {/* Floating stats card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.5 }}
            className="absolute bottom-6 left-[-16px] bg-white rounded-2xl px-4 py-3 shadow-card-hover border border-primary-100 z-20"
          >
            <p className="text-xs text-gray-500 font-medium">Disponible para</p>
            <p className="text-lg font-black text-primary">0 – 24 meses</p>
            <p className="text-xs text-gray-500">toda la etapa de inicio</p>
          </motion.div>

          {/* Floating Peru card */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.5 }}
            className="absolute top-6 right-[-16px] bg-white rounded-2xl px-4 py-3 shadow-card-hover border border-secondary/30 z-20"
          >
            <div className="flex items-center gap-2">
              <span className="text-2xl">🇵🇪</span>
              <div>
                <p className="text-xs text-gray-500 font-medium">Diseñado para</p>
                <p className="text-sm font-bold text-secondary">Madres peruanas</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        onClick={scrollDown}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1 text-primary/50 hover:text-primary transition-colors"
      >
        <span className="text-xs font-medium">Descubre más</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown size={22} />
        </motion.div>
      </motion.button>
    </section>
  );
}
