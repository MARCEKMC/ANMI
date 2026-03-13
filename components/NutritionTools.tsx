'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calculator, BookOpen, Heart, ChevronRight } from 'lucide-react';

// ─── BMI Calculator ─────────────────────────────────────────────────────────

const WHO_WEIGHT_FOR_AGE: Record<number, { minus2: number; plus2: number }> = {
  0: { minus2: 2.1, plus2: 4.4 },
  1: { minus2: 2.9, plus2: 5.8 },
  2: { minus2: 3.8, plus2: 7.1 },
  3: { minus2: 4.4, plus2: 8.0 },
  4: { minus2: 4.9, plus2: 8.7 },
  6: { minus2: 5.7, plus2: 9.8 },
  9: { minus2: 7.0, plus2: 11.9 },
  12: { minus2: 7.7, plus2: 12.9 },
  18: { minus2: 8.1, plus2: 15.3 },
  24: { minus2: 9.3, plus2: 16.1 },
};

function getNearestAge(age: number): number {
  const keys = Object.keys(WHO_WEIGHT_FOR_AGE).map(Number);
  return keys.reduce((prev, curr) =>
    Math.abs(curr - age) < Math.abs(prev - age) ? curr : prev
  );
}

function BMICalculator() {
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [age, setAge] = useState('');
  const [result, setResult] = useState<null | { bmi: number; status: string; color: string; emoji: string; advice: string }>(null);

  const calculate = () => {
    const w = parseFloat(weight);
    const h = parseFloat(height) / 100;
    const a = parseInt(age);

    if (!w || !h || !a || h <= 0) return;

    const bmi = w / (h * h);
    const nearest = getNearestAge(a);
    const ref = WHO_WEIGHT_FOR_AGE[nearest];

    let status: string, color: string, emoji: string, advice: string;

    if (w < ref.minus2) {
      status = 'Bajo peso';
      color = '#FF6B6B';
      emoji = '⚠️';
      advice = 'Consulta con un médico o nutricionista. Tu bebé podría necesitar apoyo nutricional adicional.';
    } else if (w > ref.plus2) {
      status = 'Posible sobrepeso';
      color = '#FFB347';
      emoji = '📊';
      advice = 'Consulta con tu pediatra para revisar el patrón de alimentación de tu bebé.';
    } else {
      status = 'Peso adecuado ✓';
      color = '#4CAF82';
      emoji = '🎉';
      advice = '¡Tu bebé está creciendo bien! Sigue con una alimentación variada y nutritiva.';
    }

    setResult({ bmi: parseFloat(bmi.toFixed(1)), status, color, emoji, advice });
  };

  return (
    <div className="space-y-5">
      <p className="text-sm text-gray-500">Calcula el IMC de tu bebé y compáralo con las referencias de la OMS.</p>
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: 'Peso (kg)', value: weight, set: setWeight, placeholder: 'ej. 7.2', step: '0.1' },
          { label: 'Talla (cm)', value: height, set: setHeight, placeholder: 'ej. 68', step: '0.5' },
          { label: 'Edad (meses)', value: age, set: setAge, placeholder: 'ej. 9', step: '1' },
        ].map((f) => (
          <div key={f.label}>
            <label className="block text-xs font-semibold text-gray-600 mb-1">{f.label}</label>
            <input
              type="number"
              min="0"
              step={f.step}
              value={f.value}
              onChange={(e) => f.set(e.target.value)}
              placeholder={f.placeholder}
              className="tool-input text-sm"
            />
          </div>
        ))}
      </div>

      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.97 }}
        onClick={calculate}
        className="w-full py-3 rounded-xl text-white font-bold text-sm shadow-glow/30 flex items-center justify-center gap-2"
        style={{ background: 'linear-gradient(135deg, #FF8C42, #E6721D)' }}
      >
        <Calculator size={16} />
        Calcular IMC
      </motion.button>

      <AnimatePresence>
        {result && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="rounded-2xl p-5 border-2 bg-white"
            style={{ borderColor: result.color }}
          >
            <div className="flex items-center gap-3 mb-3">
              <span className="text-3xl">{result.emoji}</span>
              <div>
                <p className="text-2xl font-black" style={{ color: result.color }}>{result.bmi} kg/m²</p>
                <p className="font-bold text-sm" style={{ color: result.color }}>{result.status}</p>
              </div>
            </div>
            <p className="text-sm text-gray-600 bg-gray-50 rounded-xl p-3">{result.advice}</p>
            <p className="text-xs text-gray-400 mt-2">* Este cálculo es orientativo. Consulta siempre con tu pediatra.</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── Feeding Guide ────────────────────────────────────────────────────────────

const feedingGuide: Record<string, { title: string; foods: string[]; avoid: string[]; texture: string; tip: string }> = {
  '0-5': {
    title: 'Lactancia materna exclusiva',
    foods: ['🤱 Leche materna exclusiva (o fórmula si no es posible)'],
    avoid: ['❌ Agua', '❌ Jugos', '❌ Infusiones', '❌ Otros alimentos'],
    texture: 'Solo líquido (leche)',
    tip: 'La leche materna tiene todo lo que tu bebé necesita. Da el pecho a demanda, mínimo 8-12 veces al día.',
  },
  '6-7': {
    title: 'Inicio de alimentación complementaria',
    foods: ['🥕 Purés de verduras (zanahoria, zapallo, papa)', '🍌 Frutas maduras bien aplastadas (plátano, pera, manzana)', '🍗 Pequeñas cantidades de pollo o res bien cocida y triturada', '🥚 Yema de huevo cocida'],
    avoid: ['❌ Sal ni azúcar', '❌ Miel', '❌ Leche de vaca como bebida', '❌ Alimentos con choking'],
    texture: 'Purés muy suaves y papillas',
    tip: 'Empieza con 2-3 cucharadas, aumentando gradualmente. Sigue con lactancia materna.',
  },
  '8-9': {
    title: 'Más variedad y texturas',
    foods: ['🥚 Huevo entero bien cocido', '🐟 Pescado sin espinas (bonito, jurel)', '🫘 Menestras bien cocidas y aplastadas (lentejas, frijoles)', '🥦 Más verduras variadas', '🍠 Camote, yuca, olluco'],
    avoid: ['❌ Pesacados de alto mercurio (tiburón, atún enlatado frecuente)', '❌ Sal en exceso', '❌ Alimentos muy duros'],
    texture: 'Papillas más gruesas, alimentos aplastados con tenedor',
    tip: 'Ofrece 3-4 comidas al día. ¡Incluye proteína animal en cada comida principal!',
  },
  '10-12': {
    title: 'Picados pequeños y variedad',
    foods: ['🍖 Carnes blandas bien cocidas en trocitos', '🌽 Cereales (avena, quinua, arroz)', '🧆 Legumbres más enteras', '🫐 Frutas variadas en trocitos', '🧀 Queso fresco en pequeñas cantidades'],
    avoid: ['❌ Miel (hasta 12 meses)', '❌ Leche de vaca hasta el año', '❌ Frutos secos enteros'],
    texture: 'Alimentos picados en trozos pequeños (~1 cm)',
    tip: 'El bebé ya puede probar casi todos los alimentos de la familia, adaptados en textura.',
  },
  '12-24': {
    title: 'Alimentación familiar adaptada',
    foods: ['🍽️ Comida familiar sin sal/azúcar extra', '🥛 Leche de vaca integrada ya es posible', '🥗 Ensaladas blandas picadas', '🐔 Pollo, res, pescado, hígado', '🫘 Quinua, kiwicha, menestras, tubérculos'],
    avoid: ['❌ Mucha sal y azúcar', '❌ Bebidas azucaradas', '❌ Comida ultra-procesada', '❌ Bebidas de cola'],
    texture: 'Similar al adulto, trozos manejables',
    tip: 'Fomenta el comer en familia y la autonomía del niño. Sigue con lactancia si es posible.',
  },
};

function getFeedingRange(months: number): string {
  if (months <= 5) return '0-5';
  if (months <= 7) return '6-7';
  if (months <= 9) return '8-9';
  if (months <= 12) return '10-12';
  return '12-24';
}

function FeedingGuide() {
  const [months, setMonths] = useState(6);
  const range = getFeedingRange(months);
  const guide = feedingGuide[range];

  return (
    <div className="space-y-5">
      <div>
        <div className="flex items-center justify-between mb-2">
          <label className="text-sm font-semibold text-gray-700">Edad del bebé</label>
          <span className="text-lg font-black text-primary">{months} {months === 1 ? 'mes' : 'meses'}</span>
        </div>
        <input
          type="range"
          min={0}
          max={24}
          value={months}
          onChange={(e) => setMonths(parseInt(e.target.value))}
          className="w-full"
        />
        <div className="flex justify-between text-xs text-gray-400 mt-1">
          <span>Recién nacido</span>
          <span>24 meses</span>
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={range}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3 }}
          className="space-y-3"
        >
          <div className="bg-primary-50 rounded-2xl p-4 border border-primary-100">
            <h4 className="font-bold text-primary mb-1">{guide.title}</h4>
            <p className="text-xs text-gray-500">
              <span className="font-semibold">Textura:</span> {guide.texture}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="bg-green-50 rounded-xl p-3 border border-green-100">
              <p className="text-xs font-bold text-green-700 mb-2">✅ Puede comer</p>
              <ul className="space-y-1">
                {guide.foods.map((f, i) => (
                  <li key={i} className="text-xs text-gray-700">{f}</li>
                ))}
              </ul>
            </div>
            <div className="bg-red-50 rounded-xl p-3 border border-red-100">
              <p className="text-xs font-bold text-red-600 mb-2">🚫 Evitar</p>
              <ul className="space-y-1">
                {guide.avoid.map((f, i) => (
                  <li key={i} className="text-xs text-gray-700">{f}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="bg-yellow-50 border border-yellow-100 rounded-xl p-3">
            <p className="text-xs font-bold text-yellow-700 mb-1">💡 Consejo ANMI</p>
            <p className="text-xs text-gray-700">{guide.tip}</p>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

// ─── Breastfeeding Guide ──────────────────────────────────────────────────────

const breastfeedingTips = [
  {
    title: 'Posición correcta',
    icon: '🤱',
    content:
      'La barriguita del bebé debe estar pegada a la tuya. Su boca debe abarcar no solo el pezón sino también la areola. La cabeza, hombros y caderas deben estar alineados.',
  },
  {
    title: 'Señales de buen agarre',
    icon: '✅',
    content:
      'Labios hacia afuera (como pez), mentón tocando el pecho, nariz libre, mejillas redondeadas. NO debes sentir dolor; si duele, retira y vuelve a intentar.',
  },
  {
    title: 'Frecuencia recomendada',
    icon: '🕐',
    content:
      'Recién nacidos: 8-12 veces al día. A partir del mes: cada 2-3 horas. A los 6 meses: 4-6 veces/día. Dar el pecho a demanda siempre será lo mejor.',
  },
  {
    title: 'Señales de hambre',
    icon: '🍼',
    content:
      'Agitación, búsqueda con la boca (reflejo de búsqueda), llevarse las manos a la boca, chupar los labios. El llanto es una señal tardía de hambre.',
  },
  {
    title: 'Beneficios comprobados',
    icon: '💪',
    content:
      'La leche materna protege contra infecciones, alergias, obesidad y diabetes. Contiene anticuerpos únicos. Es el alimento perfecto para los primeros 6 meses.',
  },
  {
    title: 'Cuidado del pezón',
    icon: '❤️',
    content:
      'Aplica unas gotas de tu propia leche al pezón después de cada toma y deja secar. Usa ropa de algodón y evita jabones en la areola. Consulta si hay grietas persistentes.',
  },
];

function BreastfeedingGuide() {
  const [selected, setSelected] = useState(0);
  const tip = breastfeedingTips[selected];

  return (
    <div className="space-y-4">
      <p className="text-sm text-gray-500">Guía completa sobre lactancia materna para los primeros meses de vida.</p>
      <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
        {breastfeedingTips.map((t, i) => (
          <motion.button
            key={i}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setSelected(i)}
            className={`flex flex-col items-center gap-1 p-2 rounded-xl border-2 transition-all ${
              selected === i
                ? 'border-primary bg-primary-50 shadow-glow/20'
                : 'border-primary-100 bg-white hover:border-primary-200'
            }`}
          >
            <span className="text-xl">{t.icon}</span>
            <span className="text-[10px] font-semibold text-gray-600 text-center leading-tight">{t.title.split(' ')[0]}</span>
          </motion.button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={selected}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
          className="bg-white rounded-2xl p-5 border-2 border-primary-100"
        >
          <div className="flex items-start gap-3">
            <span className="text-3xl">{tip.icon}</span>
            <div>
              <h4 className="font-bold text-gray-800 mb-2">{tip.title}</h4>
              <p className="text-sm text-gray-600 leading-relaxed">{tip.content}</p>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      <div className="bg-secondary/10 border border-secondary/20 rounded-xl p-4 text-sm text-gray-700">
        <strong className="text-secondary">Recuerda:</strong> Si tienes dificultades con la lactancia, busca apoyo de un
        consultor/a de lactancia o el servicio de salud más cercano. ¡No estás sola! 💛
      </div>
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

const tabs = [
  { id: 'bmi', label: 'Calculadora IMC', icon: <Calculator size={16} />, component: <BMICalculator /> },
  { id: 'guide', label: 'Guía por edad', icon: <BookOpen size={16} />, component: <FeedingGuide /> },
  { id: 'breast', label: 'Lactancia', icon: <Heart size={16} />, component: <BreastfeedingGuide /> },
];

export default function NutritionTools() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section id="herramientas" className="py-20 px-4 sm:px-6" style={{ background: '#FFF9F4' }}>
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-block bg-secondary/10 text-secondary rounded-full px-4 py-1.5 text-sm font-semibold mb-4">
            Herramientas Nutricionales
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-gray-800 mb-4">
            Recursos interactivos para{' '}
            <span style={{ color: '#4CAF82' }}>el cuidado de tu bebé</span>
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            Calcula el IMC, consulta la guía de alimentación por edad y aprende sobre lactancia.
            Todo basado en recomendaciones de la OMS y el MINSA.
          </p>
        </motion.div>

        {/* Tab card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="bg-white rounded-3xl shadow-card-hover border border-primary-50 overflow-hidden"
        >
          {/* Tabs */}
          <div className="flex border-b border-primary-50 overflow-x-auto">
            {tabs.map((tab, i) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(i)}
                className={`flex items-center gap-2 px-5 py-4 text-sm font-semibold whitespace-nowrap transition-all relative flex-1 justify-center ${
                  activeTab === i
                    ? 'text-primary bg-primary-50'
                    : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
                }`}
              >
                {tab.icon}
                {tab.label}
                {activeTab === i && (
                  <motion.div
                    layoutId="tab-indicator"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary"
                  />
                )}
              </button>
            ))}
          </div>

          {/* Tab content */}
          <div className="p-6 sm:p-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3 }}
              >
                {tabs[activeTab].component}
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>

        {/* CTA to bot */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-8 text-center"
        >
          <p className="text-gray-500 text-sm mb-3">¿Tienes más preguntas sobre la nutrición de tu bebé?</p>
          <button
            onClick={() => {
              const btn = document.querySelector<HTMLButtonElement>('[aria-label="Abrir chat con ANMI"]');
              btn?.click();
            }}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-white font-semibold text-sm shadow-glow/30 hover:shadow-glow transition-all"
            style={{ background: 'linear-gradient(135deg, #FF8C42, #E6721D)' }}
          >
            💬 Pregúntale a ANMI
            <ChevronRight size={14} />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
