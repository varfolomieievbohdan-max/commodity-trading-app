import type { Metadata, Viewport } from 'next';
import { Cormorant_Garamond, Inter, Shippori_Mincho } from 'next/font/google';
import { DoorProvider } from '@/components/DoorTransition';
import './globals.css';

const serif = Cormorant_Garamond({ subsets: ['latin'], weight: ['500', '600'], style: ['normal', 'italic'], variable: '--font-serif', display: 'swap' });
const sans = Inter({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-sans', display: 'swap' });
const jp = Shippori_Mincho({ subsets: ['latin'], weight: ['500'], variable: '--font-jp', display: 'swap', preload: false });

export const metadata: Metadata = {
  title: "The Trader's Book",
  description: 'Learn physical commodity trading, one shift at a time.',
  appleWebApp: { capable: true, title: "Trader's Book", statusBarStyle: 'black-translucent' },
};

export const viewport: Viewport = {
  themeColor: '#0B0B0C',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable} ${jp.variable}`}>
      <body className="font-sans">
        <div className="mx-auto min-h-dvh w-full max-w-[430px] overflow-x-hidden bg-ink">
          <DoorProvider>{children}</DoorProvider>
        </div>
      </body>
    </html>
  );
}
