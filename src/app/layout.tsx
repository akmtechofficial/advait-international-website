import type { Metadata } from 'next';
import { Inter, Manrope } from 'next/font/google';
import './globals.css';
import { ORGANIZATION_INFO } from '@/config/site';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { listCollection, getSiteSettings } from '@/lib/data/store';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(ORGANIZATION_INFO.domain),
  title: {
    default: 'ADVAIT International Research & Institute',
    template: '%s | ADVAIT International Research & Institute',
  },
  description:
    'ADVAIT International Research & Institute is a multidisciplinary organization working across research, skill development, recruitment, project implementation, social development, and institutional partnerships.',
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: ORGANIZATION_INFO.name,
    title: 'ADVAIT International Research & Institute',
    description:
      'Connecting people, institutions and businesses through research, professional development, workforce solutions and collaborative initiatives.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [settings, allServices] = await Promise.all([
    getSiteSettings(),
    listCollection('services'),
  ]);
  const publishedServices = allServices
    .filter((s) => s.status === 'published')
    .sort((a, b) => a.order - b.order);

  const organizationJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: settings.organizationName,
    url: ORGANIZATION_INFO.domain,
    email: settings.email,
    telephone: settings.phone,
    address: {
      '@type': 'PostalAddress',
      streetAddress: '37, Ground Floor, Rajnagar Road, Near Gokul Raj Hotel, Laheriya Ganj',
      addressLocality: 'Madhubani',
      addressRegion: 'Bihar',
      postalCode: '847211',
      addressCountry: 'IN',
    },
    sameAs: [settings.instagramUrl],
  };

  return (
    <html lang="en" className={`${inter.variable} ${manrope.variable}`}>
      <body className="min-h-screen flex flex-col bg-white text-[#17212B]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:bg-[#10243A] focus:text-white focus:px-4 focus:py-2 focus:rounded"
        >
          Skip to main content
        </a>
        <SiteHeader settings={settings} services={publishedServices} />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <SiteFooter settings={settings} services={publishedServices} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
      </body>
    </html>
  );
}
