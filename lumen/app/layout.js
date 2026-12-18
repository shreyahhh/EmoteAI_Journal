import { Inter, Newsreader, Instrument_Serif } from 'next/font/google';
import AppChrome from '../components/AppChrome';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });
const newsreader = Newsreader({ subsets: ['latin'], variable: '--font-serif' });
const instrument = Instrument_Serif({ subsets: ['latin'], weight: '400', variable: '--font-display' });

export const metadata = {
  title: 'Lumen — turn how you feel into light',
  description: 'Write one honest line about how you feel. Watch it become a star in your own night sky.',
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  themeColor: '#040407',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${newsreader.variable} ${instrument.variable}`}>
      <body className="bg-void text-ink font-sans antialiased">
        <AppChrome>{children}</AppChrome>
      </body>
    </html>
  );
}
