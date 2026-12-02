import type { Metadata, Viewport } from 'next';
import '@fontsource/sora/400.css';
import '@fontsource/sora/600.css';
import '@fontsource/sora/700.css';
import '@fontsource/sora/800.css';
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import '@fontsource/ibm-plex-mono/500.css';
import '@fontsource/ibm-plex-mono/600.css';
import './globals.css';
import SmoothScroll from '@/components/SmoothScroll';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import { SITE } from '@/lib/brand';

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: 'Showie-Tee | Building, civil and government projects in Nigeria',
  description: 'Showie-Tee Global Services Limited (RC 1865472), based in Osogbo, Osun State, builds homes, offices, roads and public facilities across Nigeria for private clients and federal, state and local government. Built right. Delivered ready.',
  icons: { icon: '/brand/emblem-lime.svg' },
  openGraph: { title: 'Showie-Tee: Built right. Delivered ready.', images: ['/media/government.jpg'] },
};
export const viewport: Viewport = { themeColor: '#024548' };

const ORG = {
  '@context': 'https://schema.org',
  '@type': 'GeneralContractor',
  name: SITE.legal,
  alternateName: SITE.name,
  url: SITE.url,
  logo: `${SITE.url}/brand/primary.svg`,
  image: `${SITE.url}/media/government.jpg`,
  telephone: SITE.tel,
  email: SITE.email,
  identifier: { '@type': 'PropertyValue', propertyID: 'CAC RC', value: SITE.rc },
  address: { '@type': 'PostalAddress', streetAddress: SITE.street, addressLocality: SITE.city, addressRegion: SITE.state, addressCountry: 'NG' },
  areaServed: { '@type': 'Country', name: 'Nigeria' },
  slogan: SITE.tagline,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-NG">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ORG) }} />
        <SmoothScroll />
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
