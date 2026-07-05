import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Mughal Motors | Buy & Sell Heavy Machinery from Japan',
  description:
    'Mughal Motors is a premium export company in Japan specializing in vehicles, heavy machinery, construction equipment, agricultural equipment, industrial equipment, generators and spare parts worldwide.',
  keywords: [
    'Mughal Motors',
    'Japanese machinery exporter',
    'construction equipment',
    'agricultural equipment',
    'industrial equipment',
    'heavy machinery',
    'vehicles export',
    'generators',
    'spare parts',
  ],
  openGraph: {
    title: 'Mughal Motors | Premium Machinery Export from Japan',
    description:
      'Buy, sell, source and export quality vehicles and machinery worldwide from Japan with trusted professional service.',
    type: 'website',
    locale: 'en_US',
    url: 'https://www.mughalmotors-co.com',
    siteName: 'Mughal Motors',
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: '/favicon.svg',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
