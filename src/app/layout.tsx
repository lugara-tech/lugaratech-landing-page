import type { Metadata } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import { isPreviewBuild, site } from '@/lib/site';
import './globals.css';

const font = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--font-jakarta', display: 'swap' });

const shouldRenderGtm = !isPreviewBuild && Boolean(site.gtmId);

const gtmBootstrapScript = shouldRenderGtm
  ? `(function(w,d,s,l,i){var h=${JSON.stringify(site.productionHosts)};if(h.indexOf(w.location.hostname)===-1)return;w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});w.gtag=w.gtag||function(){w[l].push(arguments);};w.gtag('js',new Date());var f=d.getElementsByTagName(s)[0],j=d.createElement(s);j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer',${JSON.stringify(site.gtmId)});`
  : '';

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
        {shouldRenderGtm && (
          <script dangerouslySetInnerHTML={{ __html: gtmBootstrapScript }} />
        )}
      </head>
      <body>
        {shouldRenderGtm && (
          <noscript>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${site.gtmId}`}
              height="0"
              width="0"
              style={{ display: 'none', visibility: 'hidden' }}
            />
          </noscript>
        )}
        {children}
      </body>
    </html>
  );
}
