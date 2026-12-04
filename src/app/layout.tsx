import type { Metadata, Viewport } from 'next';
import { Press_Start_2P, Rajdhani } from 'next/font/google';
import './globals.css';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import PixelBackground from '@/components/PixelBackground';
import { SITE, EMAIL, YOUTUBE } from '@/data/games';

const pixel = Press_Start_2P({ weight: '400', subsets: ['latin'], variable: '--f-pixel', display: 'swap' });
const body = Rajdhani({ weight: ['400', '500', '600', '700'], subsets: ['latin'], variable: '--f-body', display: 'swap' });

const desc = 'Arcadoff makes free offline Android games: Off Pool, Off Bowling, Off Carrom, BattleBash, Robots vs Aliens, Ashbreak and more. No internet needed.';
export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: 'Arcadoff: Free Offline Android Games', template: '%s | Arcadoff' },
  description: desc,
  applicationName: 'Arcadoff',
  keywords: ['offline games', 'free android games', 'offline pool game', 'offline bowling game', 'carrom board game', 'arcade fighting game', 'tower defense', 'Arcadoff'],
  alternates: { canonical: '/' },
  openGraph: { type: 'website', siteName: 'Arcadoff', title: 'Arcadoff: Free Offline Android Games', description: desc, url: SITE, images: [{ url: '/og.png', width: 1200, height: 630, alt: 'Arcadoff' }] },
  twitter: { card: 'summary_large_image', title: 'Arcadoff: Free Offline Android Games', description: desc, images: ['/og.png'] },
  icons: { icon: '/icon.png', apple: '/apple-icon.png' },
  robots: { index: true, follow: true },
};
export const viewport: Viewport = { themeColor: '#150a1c', colorScheme: 'dark', width: 'device-width', initialScale: 1 };

const ld = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'Organization', '@id': SITE + '/#org', name: 'Arcadoff', url: SITE, logo: SITE + '/icon.png', email: EMAIL, sameAs: [YOUTUBE] },
    { '@type': 'WebSite', '@id': SITE + '/#site', url: SITE, name: 'Arcadoff', publisher: { '@id': SITE + '/#org' } },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${pixel.variable} ${body.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
        <PixelBackground />
        <div className="crt" aria-hidden="true" />
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
