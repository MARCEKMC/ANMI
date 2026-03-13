import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'ANMI - Asistente Nutricional Materno Infantil',
  description:
    'ANMI es un asistente nutricional gratuito para madres peruanas. Orientación sobre alimentación de bebés de 0 a 2 años basada en las guías del MINSA y la OMS.',
  keywords: [
    'nutrición infantil',
    'lactancia materna',
    'alimentación complementaria',
    'bebés Perú',
    'MINSA',
    'OMS',
    'ANMI',
    'asistente nutricional',
  ],
  authors: [{ name: 'ELAINE corp' }],
  creator: 'ELAINE corp',
  openGraph: {
    title: 'ANMI - Asistente Nutricional Materno Infantil',
    description:
      'Orientación nutricional gratuita para madres peruanas. Basado en guías del MINSA y OMS.',
    type: 'website',
    locale: 'es_PE',
    siteName: 'ANMI',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ANMI - Asistente Nutricional Materno Infantil',
    description: 'Tu asistente nutricional materno infantil gratuito',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#FF8C42',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className={inter.variable}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
