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

export const metadata: Metadata = {
  title: 'Showie-Tee | Building, civil and government projects in Nigeria',
  description: 'Showie-Tee Global Services Limited builds homes, offices, roads and public facilities across Nigeria for private clients and federal, state and local government. Built right. Delivered ready.',
  icons: { icon: '/brand/emblem-lime.svg' },
  openGraph: { title: 'Showie-Tee: Built right. Delivered ready.', images: ['/media/handover.jpg'] },
};
export const viewport: Viewport = { themeColor: '#024548' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-NG">
      <body>
        <SmoothScroll />
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
