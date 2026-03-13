'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, MapPin } from 'lucide-react';

type Region = 'costa' | 'sierra' | 'selva';

const regionData: Record<Region, {
  label: string;
  color: string;
  lightColor: string;
  emoji: string;
  description: string;
  foods: { name: string; emoji: string; benefit: string; recipe: string }[];
  tip: string;
}> = {
  costa: {
    label: 'Costa',
    color: '#FF8C42',
    lightColor: '#FFF4EC',
    emoji: '🌊',
    description: 'La costa peruana ofrece abundantes recursos marinos y frutas tropicales, ideales para la nutrición infantil.',
    foods: [
      { name: 'Anchoveta / Bonito', emoji: '🐟', benefit: 'Rico en omega-3 y proteínas para el desarrollo cerebral', recipe: 'Puré de pescado con camote: cocina bonito al vapor, desmenúzalo bien y mezcla con puré de camote.' },
      { name: 'Camote', emoji: '🍠', benefit: 'Fuente de vitamina A y carbohidratos de fácil digestión', recipe: 'Puré de camote con aceite de oliva y un poco de zanahoria, suave y dulce para bebés de 6+ meses.' },
      { name: 'Palta / Aguacate', emoji: '🥑', benefit: 'Grasas saludables esenciales para el cerebro en desarrollo', recipe: 'Aplasta palta madura con limón, ideal para bebés de 6+ meses como primer alimento sólido.' },
      { name: 'Plátano de isla', emoji: '🍌', benefit: 'Potasio, energía y fácil digestión', recipe: 'Aplasta plátano maduro con leche materna o de fórmula para un puré cremoso desde los 6 meses.' },
      { name: 'Leche / Queso fresco', emoji: '🧀', benefit: 'Calcio y proteínas para huesos fuertes (de 10-12 meses)', recipe: 'Mezcla queso fresco desmenuzado en purés de verduras para añadir proteína y calcio.' },
      { name: 'Lúcuma', emoji: '🟡', benefit: 'Hierro, betacaroteno y sabor natural dulce sin azúcar', recipe: 'Puré de lúcuma mezclado con plátano, un postre nutritivo y natural para bebés de 8+ meses.' },
    ],
    tip: '💡 Los pescados de la costa son una fuente excelente de omega-3. Ofrece bonito o jurel 2-3 veces por semana a partir de los 8 meses.',
  },
  sierra: {
    label: 'Sierra',
    color: '#4CAF82',
    lightColor: '#EDF7F2',
    emoji: '⛰️',
    description: 'La sierra peruana es hogar de superalimentos ancestrales como la quinua y la kiwicha, perfectos para bebés.',
    foods: [
      { name: 'Quinua', emoji: '🌾', benefit: 'Proteína completa con todos los aminoácidos esenciales, hierro y calcio', recipe: 'Papilla de quinua: cocina quinua con agua hasta muy suave, mezcla con leche materna y un poco de plátano.' },
      { name: 'Kiwicha / Amaranto', emoji: '🌿', benefit: 'Alta en calcio, hierro y proteína, ideal para prevenir anemia', recipe: 'Mazamorra de kiwicha: cocina en agua o leche con camote aplastado. Sin azúcar.' },
      { name: 'Papa nativa', emoji: '🥔', benefit: 'Vitamina C, potasio y carbohidratos de fácil digestión', recipe: 'Puré de papa nativa con aceite vegetal y zanahoria, nutritivo y reconfortante desde los 6 meses.' },
      { name: 'Carne de res / hígado', emoji: '🥩', benefit: 'Hierro hemínico de alta absorción, fundamental contra la anemia', recipe: 'Hígado de res cocido muy bien y triturado finamente sobre puré de papa. 1-2 veces por semana.' },
      { name: 'Olluco / Oca', emoji: '🟡', benefit: 'Vitamina C y carbohidratos digestivos para energía', recipe: 'Puré cremoso de olluco con leche y aceite. Excelente para bebés de 8+ meses en la sierra.' },
      { name: 'Leche de vaca serrana', emoji: '🥛', benefit: 'Calcio y proteínas (introduce a partir de 12 meses como bebida)', recipe: 'Avena con leche de vaca bien cocida (de 12 meses en adelante). Añade plátano o camote.' },
    ],
    tip: '💡 La quinua y la kiwicha son los mejores aliados contra la anemia infantil en la sierra. Inclúyelas desde los 6 meses en sopas y papillas.',
  },
  selva: {
    label: 'Selva',
    color: '#2E8B57',
    lightColor: '#E8F5EE',
    emoji: '🌳',
    description: 'La selva amazónica ofrece frutas únicas y ricos nutrientes tropicales para el crecimiento saludable.',
    foods: [
      { name: 'Plátano / Plátano verde', emoji: '🍌', benefit: 'Energía, potasio, fibra prebiótica para flora intestinal sana', recipe: 'Mazamorra de plátano verde: cocina y aplasta con leche materna, nutritivo y muy digestivo.' },
      { name: 'Yuca', emoji: '🌿', benefit: 'Energía de lenta liberación, vitamina C y bajo en alérgenos', recipe: 'Puré de yuca cocida bien suave con aceite de oliva. Ideal desde los 7 meses.' },
      { name: 'Pijuayo (Pejibaye)', emoji: '🔶', benefit: 'Betacaroteno (vitamina A), vitamina C y energía', recipe: 'Pijuayo cocido y aplastado con leche o aceite, excelente fuente de vitamina A para bebés de 8+ meses.' },
      { name: 'Camu camu', emoji: '🍒', benefit: 'La fruta con más vitamina C del mundo, fortalece el sistema inmune', recipe: 'Jugo diluido de camu camu (para niños de 12+ meses). Muy ácido, siempre diluir y sin azúcar.' },
      { name: 'Pescado de río (paiche, doncella)', emoji: '🐠', benefit: 'Proteína de alto valor biológico y omega-3 de agua dulce', recipe: 'Puré de paiche al vapor con yuca y una gota de limón. Sin espinas. Fromenta la 8+ meses.' },
      { name: 'Cocona / Aguaje', emoji: '🟠', benefit: 'Vitamina A (betacaroteno), hierro y antioxidantes', recipe: 'Pulpa de aguaje mezclada con plátano maduro. Antioxidante natural para bebés de 10+ meses.' },
    ],
    tip: '💡 Las frutas amazónicas como el camu camu y el aguaje son extraordinariamente ricas en vitamina A y C. Perfectas para proteger la vista y el sistema inmune.',
  },
};

// Simplified SVG paths for Peru regions
const CostaPath = () => (
  <path
    d="M 118 15 L 138 25 L 148 45 L 152 70 L 150 100 L 145 130 L 140 155 L 135 180 L 130 205 L 125 230 L 120 255 L 115 275 L 110 295 L 105 310 L 100 325 L 95 340 L 88 355 L 82 370 L 78 385 L 72 398 L 70 412 L 75 415 L 85 410 L 95 400 L 105 390 L 115 378 L 125 365 L 132 348 L 138 330 L 142 312 L 145 293 L 145 272 L 148 250 L 150 228 L 152 205 L 155 182 L 158 158 L 165 135 L 168 108 L 162 80 L 155 55 L 145 35 L 132 20 Z"
    className="map-region"
  />
);

const SierraPath = () => (
  <path
    d="M 138 25 L 165 18 L 188 22 L 208 30 L 225 45 L 235 65 L 238 88 L 232 112 L 225 135 L 218 158 L 214 182 L 210 205 L 205 230 L 198 255 L 190 278 L 182 300 L 175 320 L 168 338 L 162 355 L 155 378 L 148 395 L 145 412 L 150 415 L 160 410 L 168 400 L 175 388 L 180 372 L 185 355 L 188 338 L 190 318 L 195 298 L 200 278 L 205 255 L 210 230 L 215 205 L 218 180 L 222 155 L 228 130 L 235 105 L 240 80 L 240 55 L 232 35 L 220 20 L 205 15 L 188 12 L 168 12 L 148 15 L 138 25 Z M 152 205 L 155 182 L 158 158 L 165 135 L 168 108 L 162 80 L 155 55 L 148 45 L 148 70 L 150 100 L 145 130 L 140 155 L 135 180 L 130 205 L 125 230 L 120 255 L 115 275 L 110 295 L 105 310 L 100 325 L 95 340 L 88 355 L 82 370 L 78 385 L 72 398 L 75 415 L 78 418 L 85 415 L 95 410 L 105 400 L 115 388 L 125 372 L 132 355 L 138 338 L 142 318 L 145 298 L 145 278 L 148 255 L 150 232 Z"
    className="map-region"
  />
);

const SelvaPath = () => (
  <path
    d="M 208 30 L 238 28 L 268 32 L 295 40 L 318 55 L 335 75 L 345 98 L 348 122 L 345 148 L 340 172 L 335 195 L 328 218 L 320 242 L 312 264 L 305 285 L 298 305 L 290 322 L 280 338 L 268 352 L 255 362 L 242 370 L 228 375 L 218 375 L 210 370 L 200 360 L 192 345 L 185 328 L 180 310 L 175 292 L 170 272 L 165 250 L 160 228 L 155 205 L 152 182 L 150 158 L 152 135 L 156 110 L 162 88 L 170 68 L 180 50 L 192 38 L 208 30 Z M 225 45 L 218 62 L 212 82 L 208 105 L 205 128 L 202 152 L 200 175 L 198 200 L 196 225 L 195 250 L 195 272 L 198 292 L 202 310 L 208 325 L 215 338 L 222 350 L 230 360 L 238 368 L 248 372 Z"
    className="map-region"
  />
);

export default function PeruMap() {
  const [active, setActive] = useState<Region | null>(null);
  const [hovered, setHovered] = useState<Region | null>(null);

  const getColor = (region: Region) => {
    if (active === region) return regionData[region].color;
    if (hovered === region) return regionData[region].color + 'CC';
    return region === 'costa' ? '#FFD0A9' : region === 'sierra' ? '#A8DDCA' : '#86CFAA';
  };

  return (
    <section id="regiones" className="py-20 px-4 sm:px-6 bg-white">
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
            🗺️ Alimentos por Región
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-gray-800 mb-4">
            El Perú te da lo mejor{' '}
            <span style={{ color: '#FF8C42' }}>para tu bebé</span>
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            Cada región del Perú tiene alimentos únicos y nutritivos. Selecciona tu región
            y descubre qué alimentos locales son ideales para tu bebé.
          </p>
        </motion.div>

        <div className="flex flex-col lg:flex-row items-center gap-10">
          {/* Left: Map */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex-shrink-0 flex flex-col items-center gap-6"
          >
            {/* Region buttons for mobile / labels */}
            <div className="flex gap-3 flex-wrap justify-center">
              {(['costa', 'sierra', 'selva'] as Region[]).map((r) => (
                <button
                  key={r}
                  onClick={() => setActive(active === r ? null : r)}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl font-semibold text-sm border-2 transition-all"
                  style={{
                    borderColor: active === r ? regionData[r].color : '#E5E7EB',
                    backgroundColor: active === r ? regionData[r].color : 'white',
                    color: active === r ? 'white' : '#4B5563',
                  }}
                >
                  {regionData[r].emoji} {regionData[r].label}
                </button>
              ))}
            </div>

            {/* SVG Map */}
            <div className="relative">
              <svg
                viewBox="0 0 420 440"
                className="w-64 sm:w-80 peru-svg"
                style={{ filter: 'drop-shadow(0 8px 24px rgba(0,0,0,0.15))' }}
              >
                {/* Background */}
                <rect width="420" height="440" fill="#E8F4FD" rx="12" />

                {/* Ocean waves hint */}
                <text x="22" y="200" fill="#93C5FD" fontSize="10" transform="rotate(-90, 22, 200)" opacity="0.7">OCÉANO PACÍFICO</text>

                {/* Selva */}
                <g onClick={() => setActive(active === 'selva' ? null : 'selva')}
                  onMouseEnter={() => setHovered('selva')}
                  onMouseLeave={() => setHovered(null)}>
                  <path
                    d="M 188 22 L 225 15 L 265 18 L 300 30 L 330 50 L 350 78 L 358 110 L 355 145 L 348 178 L 338 210 L 325 240 L 312 268 L 298 292 L 282 314 L 265 330 L 248 342 L 232 348 L 218 345 L 206 335 L 195 318 L 188 298 L 183 275 L 180 250 L 178 225 L 175 200 L 172 175 L 170 148 L 168 120 L 168 92 L 172 65 L 180 42 Z"
                    fill={getColor('selva')}
                    stroke="white"
                    strokeWidth="2"
                    className="map-region cursor-pointer transition-all duration-200"
                  />
                  <text x="265" y="185" fill="white" fontSize="12" fontWeight="bold" textAnchor="middle"
                    style={{ pointerEvents: 'none', textShadow: '0 1px 3px rgba(0,0,0,0.5)' }}>
                    SELVA
                  </text>
                  <text x="265" y="200" fill="white" fontSize="16" textAnchor="middle" style={{ pointerEvents: 'none' }}>🌳</text>
                </g>

                {/* Sierra */}
                <g onClick={() => setActive(active === 'sierra' ? null : 'sierra')}
                  onMouseEnter={() => setHovered('sierra')}
                  onMouseLeave={() => setHovered(null)}>
                  <path
                    d="M 148 18 L 188 22 L 180 42 L 172 65 L 168 92 L 168 120 L 170 148 L 172 175 L 175 200 L 178 225 L 180 250 L 183 275 L 188 298 L 195 318 L 206 335 L 210 345 L 200 360 L 188 368 L 175 370 L 162 362 L 152 348 L 145 330 L 140 308 L 138 285 L 138 260 L 138 235 L 140 208 L 140 182 L 142 155 L 145 128 L 148 100 L 150 72 L 152 48 Z"
                    fill={getColor('sierra')}
                    stroke="white"
                    strokeWidth="2"
                    className="map-region cursor-pointer transition-all duration-200"
                  />
                  <text x="165" y="185" fill="white" fontSize="11" fontWeight="bold" textAnchor="middle"
                    style={{ pointerEvents: 'none', textShadow: '0 1px 3px rgba(0,0,0,0.5)' }}>
                    SIERRA
                  </text>
                  <text x="165" y="200" fill="white" fontSize="16" textAnchor="middle" style={{ pointerEvents: 'none' }}>⛰️</text>
                </g>

                {/* Costa */}
                <g onClick={() => setActive(active === 'costa' ? null : 'costa')}
                  onMouseEnter={() => setHovered('costa')}
                  onMouseLeave={() => setHovered(null)}>
                  <path
                    d="M 108 12 L 148 18 L 152 48 L 150 72 L 148 100 L 145 128 L 142 155 L 140 182 L 140 208 L 138 235 L 138 260 L 138 285 L 140 308 L 145 330 L 152 348 L 158 362 L 152 380 L 142 390 L 130 392 L 118 388 L 108 378 L 100 362 L 92 345 L 85 325 L 78 305 L 72 282 L 68 258 L 65 232 L 65 205 L 68 178 L 72 152 L 78 125 L 85 98 L 94 72 L 100 48 Z"
                    fill={getColor('costa')}
                    stroke="white"
                    strokeWidth="2"
                    className="map-region cursor-pointer transition-all duration-200"
                  />
                  <text x="110" y="196" fill="white" fontSize="11" fontWeight="bold" textAnchor="middle"
                    style={{ pointerEvents: 'none', textShadow: '0 1px 3px rgba(0,0,0,0.5)' }}>
                    COSTA
                  </text>
                  <text x="109" y="212" fill="white" fontSize="16" textAnchor="middle" style={{ pointerEvents: 'none' }}>🌊</text>
                </g>

                {/* Map pin */}
                <text x="195" y="420" fill="#9CA3AF" fontSize="9" textAnchor="middle">Haz clic en una región</text>
              </svg>
            </div>
          </motion.div>

          {/* Right: Info panel */}
          <motion.div
            className="flex-1 w-full"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <AnimatePresence mode="wait">
              {active ? (
                <motion.div
                  key={active}
                  initial={{ opacity: 0, scale: 0.95, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: -20 }}
                  transition={{ duration: 0.4 }}
                  className="rounded-3xl overflow-hidden shadow-card-hover border"
                  style={{ borderColor: regionData[active].color + '40' }}
                >
                  {/* Region header */}
                  <div className="p-6" style={{ background: `linear-gradient(135deg, ${regionData[active].color}, ${regionData[active].color}BB)` }}>
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-3xl">{regionData[active].emoji}</span>
                          <h3 className="text-2xl font-black text-white">{regionData[active].label}</h3>
                        </div>
                        <p className="text-white/85 text-sm leading-relaxed max-w-md">
                          {regionData[active].description}
                        </p>
                      </div>
                      <button
                        onClick={() => setActive(null)}
                        className="p-2 bg-white/20 hover:bg-white/30 rounded-xl text-white transition-colors"
                      >
                        <X size={16} />
                      </button>
                    </div>
                  </div>

                  {/* Foods grid */}
                  <div className="p-5" style={{ background: regionData[active].lightColor }}>
                    <h4 className="font-bold text-gray-800 mb-3 text-sm">
                      <MapPin size={14} className="inline mr-1" style={{ color: regionData[active].color }} />
                      Alimentos nutritivos de la {regionData[active].label}
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {regionData[active].foods.map((food, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: i * 0.07 }}
                          className="bg-white rounded-2xl p-3 shadow-sm border border-white group hover:shadow-card transition-shadow"
                        >
                          <div className="flex items-start gap-2">
                            <span className="text-2xl">{food.emoji}</span>
                            <div className="flex-1 min-w-0">
                              <p className="font-bold text-sm text-gray-800">{food.name}</p>
                              <p className="text-xs text-gray-500 mt-0.5 leading-tight">{food.benefit}</p>
                              <details className="mt-2">
                                <summary className="text-xs font-semibold cursor-pointer" style={{ color: regionData[active].color }}>
                                  Ver receta
                                </summary>
                                <p className="text-xs text-gray-600 mt-1 leading-relaxed">{food.recipe}</p>
                              </details>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>

                    {/* Tip */}
                    <div className="mt-4 p-3 rounded-xl text-sm text-gray-700 bg-white border"
                      style={{ borderColor: regionData[active].color + '40' }}>
                      {regionData[active].tip}
                    </div>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center justify-center h-80 rounded-3xl border-2 border-dashed border-primary-200 bg-primary-50/40"
                >
                  <span className="text-6xl mb-4">🗺️</span>
                  <p className="text-lg font-bold text-gray-700 mb-2">Selecciona una región</p>
                  <p className="text-sm text-gray-500 text-center max-w-xs">
                    Haz clic en <strong>Costa</strong>, <strong>Sierra</strong> o <strong>Selva</strong>{' '}
                    en el mapa para ver los alimentos nutritivos de esa región.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
