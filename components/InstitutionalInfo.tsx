'use client';

import { motion } from 'framer-motion';
import { ExternalLink, CheckCircle, FileText, Globe } from 'lucide-react';

const guidelines = [
  { org: 'OMS', text: 'Lactancia materna exclusiva durante los primeros 6 meses de vida' },
  { org: 'MINSA', text: 'Lactancia materna complementada hasta los 2 años o más' },
  { org: 'OMS', text: 'Alimentación complementaria a partir de los 6 meses' },
  { org: 'MINSA', text: 'Suplementación con hierro a partir de los 4 meses en prematuros / 6 meses en nacidos a término' },
  { org: 'OMS', text: 'Diversidad alimentaria mínima de 5 grupos de alimentos al día a partir de 6 meses' },
  { org: 'MINSA', text: 'Control de crecimiento y desarrollo (CRED) mensual en el primer año' },
];

const resources = [
  {
    org: 'OMS',
    title: 'Alimentación del lactante y del niño pequeño',
    url: 'https://www.who.int/es/health-topics/infant-feeding',
    color: '#2196F3',
  },
  {
    org: 'MINSA',
    title: 'Guía de Práctica Clínica para la Atención Integral del Niño Menor de 5 años',
    url: 'https://www.gob.pe/minsa',
    color: '#D32F2F',
  },
  {
    org: 'OMS',
    title: 'Principios orientadores para la alimentación complementaria del niño amamantado',
    url: 'https://www.paho.org/es/temas/alimentacion-del-lactante-nino-pequeno',
    color: '#2196F3',
  },
  {
    org: 'MINSA',
    title: 'Plan Nacional para la Reducción de la Desnutrición Crónica Infantil',
    url: 'https://www.gob.pe/minsa',
    color: '#D32F2F',
  },
];

export default function InstitutionalInfo() {
  return (
    <section id="institucional" className="py-20 px-4 sm:px-6" style={{ background: 'linear-gradient(180deg, #FFF9F4 0%, #EDF7F2 100%)' }}>
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-block bg-secondary/10 text-secondary rounded-full px-4 py-1.5 text-sm font-semibold mb-4">
            Respaldo Institucional
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-gray-800 mb-4">
            Basado en las guías del{' '}
            <span style={{ color: '#D32F2F' }}>MINSA</span>{' '}
            y la <span style={{ color: '#2196F3' }}>OMS</span>
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            Toda la información que ANMI proporciona está fundamentada en las directrices oficiales
            del Ministerio de Salud del Perú y la Organización Mundial de la Salud.
          </p>
        </motion.div>

        {/* Institution cards */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {/* OMS Card */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="bg-white rounded-3xl p-7 shadow-card border border-blue-100 hover:shadow-card-hover transition-all"
          >
            <div className="flex items-start gap-4 mb-5">
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-white font-black text-xl shadow-lg flex-shrink-0"
                style={{ background: 'linear-gradient(135deg, #1565C0, #2196F3)' }}>
                OMS
              </div>
              <div>
                <h3 className="font-black text-gray-800 text-xl">Organización Mundial de la Salud</h3>
                <p className="text-blue-600 text-sm font-medium flex items-center gap-1">
                  <Globe size={12} />
                  WHO / OMS Global
                </p>
              </div>
            </div>
            <p className="text-gray-600 text-sm leading-relaxed mb-5">
              La OMS establece los estándares globales de nutrición infantil. Sus recomendaciones
              sobre lactancia materna y alimentación complementaria son la base científica de ANMI.
            </p>
            <div className="space-y-2">
              {['Estándares de crecimiento infantil WHO', 'Diversidad alimentaria mínima', 'Duración recomendada de lactancia materna'].map((item, i) => (
                <div key={i} className="flex items-center gap-2 text-sm text-gray-700">
                  <CheckCircle size={14} className="text-blue-500 flex-shrink-0" />
                  {item}
                </div>
              ))}
            </div>
            <a
              href="https://www.who.int/es/health-topics/infant-feeding"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-800 transition-colors"
            >
              Ver guías oficiales <ExternalLink size={13} />
            </a>
          </motion.div>

          {/* MINSA Card */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="bg-white rounded-3xl p-7 shadow-card border border-red-100 hover:shadow-card-hover transition-all"
          >
            <div className="flex items-start gap-4 mb-5">
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-white font-black text-lg shadow-lg flex-shrink-0"
                style={{ background: 'linear-gradient(135deg, #B71C1C, #D32F2F)' }}>
                <span className="text-sm font-black leading-tight text-center">MINSA</span>
              </div>
              <div>
                <h3 className="font-black text-gray-800 text-xl">Ministerio de Salud del Perú</h3>
                <p className="text-red-600 text-sm font-medium flex items-center gap-1">
                  <span>🇵🇪</span>
                  Gobierno del Perú
                </p>
              </div>
            </div>
            <p className="text-gray-600 text-sm leading-relaxed mb-5">
              El MINSA adapta las recomendaciones internacionales a la realidad peruana, considerando
              nuestra diversidad regional, cultural y alimentaria. ANMI sigue sus protocolos.
            </p>
            <div className="space-y-2">
              {['Guías de alimentación para niños peruanos', 'Programa de suplementación con hierro', 'Control de crecimiento y desarrollo (CRED)'].map((item, i) => (
                <div key={i} className="flex items-center gap-2 text-sm text-gray-700">
                  <CheckCircle size={14} className="text-red-400 flex-shrink-0" />
                  {item}
                </div>
              ))}
            </div>
            <a
              href="https://www.gob.pe/minsa"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-red-600 hover:text-red-800 transition-colors"
            >
              Ver sitio del MINSA <ExternalLink size={13} />
            </a>
          </motion.div>
        </div>

        {/* Guidelines */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-3xl p-7 shadow-card border border-primary-100 mb-10"
        >
          <h3 className="font-black text-gray-800 text-xl mb-5 flex items-center gap-2">
            <FileText size={20} className="text-primary" />
            Principios que guían a ANMI
          </h3>
          <div className="grid sm:grid-cols-2 gap-3">
            {guidelines.map((g, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="flex items-start gap-3 p-3 rounded-xl bg-warm-bg border border-primary-50"
              >
                <span className={`text-xs font-black px-2 py-0.5 rounded-full flex-shrink-0 mt-0.5 ${
                  g.org === 'OMS'
                    ? 'bg-blue-100 text-blue-700'
                    : 'bg-red-100 text-red-700'
                }`}>
                  {g.org}
                </span>
                <p className="text-sm text-gray-700">{g.text}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Resources */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="font-black text-gray-800 text-lg mb-4 text-center">Recursos oficiales de referencia</h3>
          <div className="grid sm:grid-cols-2 gap-3">
            {resources.map((r, i) => (
              <a
                key={i}
                href={r.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 p-4 bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-card hover:border-primary-100 transition-all group"
              >
                <span className="text-xs font-black px-2 py-1 rounded-lg flex-shrink-0"
                  style={{ background: r.color + '15', color: r.color }}>
                  {r.org}
                </span>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-700 group-hover:text-primary transition-colors leading-tight">{r.title}</p>
                </div>
                <ExternalLink size={13} className="text-gray-400 flex-shrink-0 mt-0.5" />
              </a>
            ))}
          </div>
        </motion.div>

        {/* Disclaimer */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-10 p-5 rounded-2xl bg-yellow-50 border border-yellow-100 text-sm text-gray-600"
        >
          <p className="font-bold text-yellow-800 mb-1">⚠️ Aviso importante</p>
          <p>
            ANMI proporciona <strong>orientación nutricional de carácter informativo</strong>, basada en
            guías del MINSA y OMS. No reemplaza la consulta con un médico, nutricionista o pediatra.
            Ante cualquier duda sobre la salud de tu bebé, consulta siempre con un profesional de la salud.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
