'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

const stats = [
  {
    value: 12.9,
    unit: '%',
    label: 'Desnutrición crónica infantil en Perú',
    sub: 'ENDES 2022',
    icon: '📊',
    color: '#FF8C42',
  },
  {
    value: 68,
    unit: '%',
    label: 'Niños con lactancia materna exclusiva',
    sub: 'primeros 6 meses',
    icon: '🍼',
    color: '#4CAF82',
  },
  {
    value: 43.5,
    unit: '%',
    label: 'Anemia en niños menores de 3 años',
    sub: 'ENDES 2022',
    icon: '🩸',
    color: '#FF6B6B',
  },
  {
    value: 24,
    unit: ' meses',
    label: 'Lactancia materna recomendada',
    sub: 'según OMS/MINSA',
    icon: '💛',
    color: '#FF8C42',
  },
];

function useCountUp(target: number, duration = 1800, start = false) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;
    let frame = 0;
    const totalFrames = Math.round((duration / 1000) * 60);
    const increment = target / totalFrames;
    const timer = setInterval(() => {
      frame++;
      const current = Math.min(increment * frame, target);
      setCount(parseFloat(current.toFixed(1)));
      if (frame >= totalFrames) clearInterval(timer);
    }, 1000 / 60);
    return () => clearInterval(timer);
  }, [target, duration, start]);

  return count;
}

function StatCard({ stat, index }: { stat: typeof stats[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const count = useCountUp(stat.value, 1600, visible);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.3 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ delay: index * 0.12, duration: 0.6, ease: 'easeOut' }}
      whileHover={{ y: -4, boxShadow: '0 12px 40px rgba(0,0,0,0.12)' }}
      className="bg-white rounded-2xl p-6 shadow-card border border-white hover:border-primary-100 transition-all duration-300 text-center"
    >
      <div className="text-4xl mb-3">{stat.icon}</div>
      <div className="text-4xl font-black mb-1" style={{ color: stat.color }}>
        {count.toFixed(count % 1 !== 0 ? 1 : 0)}
        <span className="text-2xl">{stat.unit}</span>
      </div>
      <p className="text-gray-700 font-semibold text-sm leading-tight mb-1">{stat.label}</p>
      <p className="text-gray-400 text-xs">{stat.sub}</p>
    </motion.div>
  );
}

export default function Stats() {
  return (
    <section id="sobre-anmi" className="py-20 px-4 sm:px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-block bg-primary-50 text-primary rounded-full px-4 py-1.5 text-sm font-semibold mb-4">
            ¿Por qué ANMI existe?
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-gray-800 mb-4">
            La nutrición infantil en el Perú{' '}
            <span style={{ color: '#FF8C42' }}>necesita atención</span>
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            Miles de madres no tienen acceso a orientación nutricional de calidad. ANMI nace para
            cambiar eso, de forma gratuita y accesible para todas.
          </p>
        </motion.div>

        {/* Stats grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
          {stats.map((stat, i) => (
            <StatCard key={i} stat={stat} index={i} />
          ))}
        </div>

        {/* Mission section */}
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="rounded-3xl overflow-hidden shadow-card-hover aspect-[4/3] relative"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://images.unsplash.com/photo-1590650046871-92c887180603?w=800&q=80&fit=crop"
              alt="Madre peruana con bebé"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/40 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4 text-white">
              <p className="font-bold text-lg">💛 Para cada mamá</p>
              <p className="text-sm text-white/80">en Costa, Sierra y Selva</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-5"
          >
            <h3 className="text-2xl sm:text-3xl font-black text-gray-800">
              Nuestra misión: <span style={{ color: '#4CAF82' }}>cero barreras</span> para la
              orientación nutricional
            </h3>
            <p className="text-gray-600 leading-relaxed">
              ANMI fue creada para que cada madre peruana tenga acceso a información nutricional
              de calidad, sin importar dónde vive, sin necesidad de registrarse, y en cualquier
              momento del día.
            </p>
            {[
              '🍼 Orientación sobre lactancia materna y destete',
              '🥣 Guías de alimentación complementaria desde los 6 meses',
              '🌿 Recetas nutritivas con alimentos del Perú',
              '📞 Números de emergencia siempre disponibles',
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * i, duration: 0.5 }}
                className="flex items-start gap-3 p-3 bg-warm-bg rounded-xl border border-primary-50"
              >
                <span className="text-lg mt-0.5">{item.split(' ')[0]}</span>
                <span className="text-gray-700 text-sm font-medium">{item.slice(item.indexOf(' ') + 1)}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
