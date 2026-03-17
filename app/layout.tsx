import type { Metadata } from 'next';
import { dmSans, dmSerifDisplay } from '@/lib/fonts';
import { Navigation } from '@/components/navigation';
import { Footer } from '@/components/footer';
import { FloatingQuoteButton } from '@/components/floating-quote-button';
import Script from 'next/script';
import './globals.css';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXTAUTH_URL || 'https://www.cordozaelectric.com'),
  title: 'Cordoza Electric | Electrical Contractor – Northern California',
  description: 'Licensed C10 electrical contractor serving Northern California. Commercial, industrial, multifamily & residential electrical services.',
  icons: {
    icon: '/favicon.svg',
    shortcut: '/favicon.svg',
  },
  openGraph: {
    title: 'Cordoza Electric | Electrical Contractor – Northern California',
    description: 'Licensed C10 electrical contractor serving Northern California. Commercial, industrial, multifamily & residential electrical services.',
    images: ['/og-image.png'],
    type: 'website',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Electrician',
  name: 'Cordoza Electric Inc.',
  telephone: '707-400-3219',
  email: 'daniel@cordozaelectric.com',
  url: 'https://www.cordozaelectric.com',
  areaServed: [
    'Alameda County',
    'Sacramento County',
    'Solano County',
    'Contra Costa County',
    'Placer County',
    'Yolo County',
    'San Joaquin County',
    'Stanislaus County',
    'Napa County',
  ],
  sameAs: [
    'https://facebook.com/cordozaelectric',
    'https://instagram.com/cordozaelectric',
    'https://yelp.com/biz/cordoza-electric',
  ],
  hasCredential: 'California C10 Electrical Contractor License #961512',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${dmSans.variable} ${dmSerifDisplay.variable}`}>
      <head>
        <Script
          id="appllm-lib"
          src="https://apps.abacus.ai/chatllm/appllm-lib.js"
          strategy="beforeInteractive"
        />
        <Script
          id="json-ld"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <a href="#main-content" className="skip-to-content">
          Skip to content
        </a>
        <Navigation />
        <main id="main-content">{children}</main>
        <Footer />
        <FloatingQuoteButton />
      </body>
    </html>
  );
}
