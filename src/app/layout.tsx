import type { Metadata } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import CookieConsent from '@/components/CookieConsent';
import { buildConsentDefaultScript } from '@/lib/consent';
import { isPreviewBuild, site } from '@/lib/site';
import './globals.css';

const font = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--font-jakarta', display: 'swap' });

const consentDefaultScript = buildConsentDefaultScript();

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: 'Lugara Tech — Tecnologia que move o seu negócio',
  description: 'Desenvolvimento de sistemas, e-commerce, integrações e produtos SaaS. Da primeira ideia à evolução da sua operação, conte com a Lugara Tech.',
  alternates: { canonical: '/' },
  robots: isPreviewBuild
    ? {
        index: false,
        follow: false,
        googleBot: {
          index: false,
          follow: false,
        },
      }
    : {
        index: true,
        follow: true,
        googleBot: {
          index: true,
          follow: true,
          'max-video-preview': -1,
          'max-image-preview': 'large',
          'max-snippet': -1,
        },
      },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    siteName: site.name,
    url: `${site.url}/`,
    title: 'Lugara Tech — Tecnologia que move o seu negócio',
    description: 'Sistemas, e-commerce e produtos digitais. Vamos construir o próximo passo do seu negócio.',
    images: [{ url: '/logo.png', width: 800, height: 168, alt: site.name }],
  },
  icons: { icon: '/symbol.png' },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={font.variable}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: consentDefaultScript }} />
      </head>
      <body>
        {children}
        <CookieConsent
          gtmId={site.gtmId}
          gtmEnabled={site.gtmEnabled}
          productionHosts={site.productionHosts}
          isPreviewBuild={isPreviewBuild}
        />
      </body>
    </html>
  );
}
