import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import { ThemeProvider } from '@/components/ThemeProvider';
import Analytics from '@/components/Analytics';
import JsonLd from '@/components/seo/JsonLd';
import { SITE_URL } from '@/lib/site';

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'LED & Solar Light Manufacturer in Jaipur | TakewayLED',
    template: '%s | TakewayLED',
  },
  description:
    'Jaipur-based manufacturer of commercial LED and solar lighting: floodlights, high bays, street lights and solar luminaires. Request factory-direct B2B pricing.',
  keywords:
    'commercial LED floodlights, UFO high bay lights, solar street light manufacturer jaipur, aasma enterprises, industrial luminaires, dolphin street light, stadium floodlights, IP65 IP66 LED rajasthan',
  openGraph: {
    type: 'website',
    siteName: 'TakewayLED',
    locale: 'en_IN',
    title: 'TakewayLED | Light The Way • Power The Future',
    description:
      'ISO 9001:2015 certified manufacturer of commercial LED floodlights, high bays, street lights & solar luminaires.',
    images: ['/logo/logo-full.png'],
  },
};

// Set NEXT_PUBLIC_GA_ID (G-XXXXXXX) in Netlify to turn analytics on.
const GA_ID = /^G-[A-Z0-9]+$/.test(process.env.NEXT_PUBLIC_GA_ID || '') ? process.env.NEXT_PUBLIC_GA_ID : undefined;

const organization = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  '@id': `${SITE_URL}/#organization`,
  name: 'TakewayLED',
  legalName: 'Aasma Enterprises',
  description: 'Manufacturer of commercial LED and solar lighting based in Jaipur, India.',
  url: SITE_URL,
  logo: `${SITE_URL}/logo/logo-full.png`,
  image: `${SITE_URL}/logo/logo-full.png`,
  telephone: '+91 97997 00898',
  email: 'contact@takewayled.com',
  foundingDate: '2009',
  address: {
    '@type': 'PostalAddress',
    streetAddress:
      "Office A-203, 2nd Floor, Chordia's Kosmos, Block A, Plot E-05, Dr. Rajendra Prasad Nagar E, Gopalpura Bypass Road",
    addressLocality: 'Jaipur',
    addressRegion: 'Rajasthan',
    postalCode: '302020',
    addressCountry: 'IN',
  },
};

const themeInitScript = `
(function() {
  try {
    var saved = localStorage.getItem('takeway-theme');
    var theme = saved === 'light' ? 'light' : 'dark';
    document.documentElement.classList.toggle('dark', theme === 'dark');
    document.documentElement.style.colorScheme = theme;
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning className={`dark ${jakarta.variable} ${jetbrains.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="bg-slate-50 text-slate-900 dark:bg-industrial-950 dark:text-slate-100 min-h-screen flex flex-col font-sans selection:bg-cyan-500 selection:text-black">
        {GA_ID && <Analytics measurementId={GA_ID} />}
        <JsonLd data={organization} />
        <ThemeProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <WhatsAppButton />
        </ThemeProvider>
      </body>
    </html>
  );
}
