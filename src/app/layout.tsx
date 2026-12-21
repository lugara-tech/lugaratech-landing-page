import type { Metadata } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import { site } from '@/lib/site';
import './globals.css';

const GTM_ID = 'GTM-KFGZH5GX';

const font = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--font-jakarta', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: 'Lugara Tech — Tecnologia que move o seu negócio',
  description: 'Desenvolvimento de sistemas, e-commerce, integrações e produtos SaaS. Da primeira ideia à evolução da sua operação, conte com a Lugara Tech.',
  alternates: { canonical: '/' },
  robots: {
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
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];
window.dataLayer.push({'gtm.start': new Date().getTime(), event: 'gtm.js'});
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`,
          }}
        />
        <script async src={`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`} />
      </head>
      <body>
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
          />
        </noscript>
        {children}
      </body>
    </html>
  );
}
