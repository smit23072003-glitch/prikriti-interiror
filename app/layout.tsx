import type { Metadata, Viewport } from 'next';
import { Cormorant_Garamond, Inter } from 'next/font/google';
import './globals.css';

const display = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  variable: '--font-display',
  display: 'swap',
});

const sans = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  variable: '--font-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Atelier Nova — Interior Design Studio',
  description:
    'A real-time 3D walkthrough of one luxury home: living room, master bedroom, modular kitchen and balcony, by Atelier Nova interior design studio.',
  keywords: ['interior design', 'luxury interiors', 'modular kitchen', '3D walkthrough', 'architecture studio'],
  openGraph: {
    title: 'Atelier Nova — Interior Design Studio',
    description: 'Walk through one beautifully designed luxury home, room by room, in real-time 3D.',
    type: 'website',
  },
};

export const viewport: Viewport = {
  themeColor: '#1C1B19',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
