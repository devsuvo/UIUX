import type {Metadata} from 'next';
import { Inter, Space_Grotesk } from 'next/font/google';
import './globals.css'; // Global styles
import { ThemeProvider } from '@/components/ThemeProvider';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import SearchModal from '@/components/SearchModal';
import CookieNotice from '@/components/CookieNotice';
import NewsletterPopup from '@/components/NewsletterPopup';
import BackToTop from '@/components/BackToTop';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Suvo Dev - UI/UX Designer & Product Specialist Portfolio',
  description: 'Premium UI/UX and web design portfolio of Suvo Dev, highlighting responsive dashboards, mobile apps, and user-centered case studies.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable} scroll-smooth`}>
      <body className="font-sans antialiased" suppressHydrationWarning>
        <ThemeProvider>
          <div className="flex flex-col min-h-screen">
            <Navbar />
            <main className="flex-grow">
              {children}
            </main>
            <Footer />
          </div>
          
          {/* Global Utility Overlays */}
          <SearchModal />
          <CookieNotice />
          <NewsletterPopup />
          <BackToTop />
        </ThemeProvider>
      </body>
    </html>
  );
}
