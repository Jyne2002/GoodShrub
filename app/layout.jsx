import './globals.css';
import { Header, Footer } from './components/SiteChrome';
import CartDrawer from './components/CartDrawer';

export const metadata = {
  title: 'Good Shrub | Cold Brew Tea',
  description: 'Discover Good Shrub single-origin sparkling iced teas.',
  icons: { icon: '/favicon.svg' },
  openGraph: { type: 'website', siteName: 'Good Shrub', title: 'Good Shrub | Cold Brew Tea', description: 'Discover Good Shrub single-origin sparkling iced teas.' },
  twitter: { card: 'summary' },
};
export const viewport = { themeColor: '#49574d' };
export default function RootLayout({ children }) {
  return <html lang="en"><body><a className="skip-link" href="#main">Skip to content</a><Header /><CartDrawer />{children}<Footer /></body></html>;
}
