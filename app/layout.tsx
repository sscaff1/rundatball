import type { Metadata } from 'next';
import { config } from '@fortawesome/fontawesome-svg-core';
import Script from 'next/script';
import { NProgressProvider } from './providers';
import { viewport } from './viewport';
import '@/styles/global.css';
import 'nprogress/nprogress.css';
import '@fortawesome/fontawesome-svg-core/styles.css';

config.autoAddCss = false;

export { viewport };

export const metadata: Metadata = {
  metadataBase: new URL('https://www.nflvisuals.com'),
  title: {
    default: 'NFL Visuals - Visualize NFL data',
    template: '%s - NFL Visuals',
  },
  description: 'NFL data visuals, interactive charts, and blogs with NFL content you cannot find anywhere else.',
  keywords: ['nfl charts', 'nfl visual data', 'nfl visualize data', 'nfl visual data blog'],
  authors: [{ name: 'Steven Scaffidi' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://www.nflvisuals.com',
    siteName: 'NFL Visuals',
    images: [
      {
        url: '/logo.png',
        width: 1200,
        height: 630,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    creator: '@Steven_Scaffidi',
  },
  icons: {
    icon: [
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  manifest: '/site.webmanifest',
  other: {
    'Content-Language': 'en-US',
    'HandheldFriendly': 'true',
    'X-UA-Compatible': 'IE=edge,chrome=1',
    'Content-Security-Policy': 'upgrade-insecure-requests',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-US">
      <head>
        <link rel="preconnect" href="https://fonts.gstatic.com" />
        <link
          href="https://fonts.googleapis.com/css2?family=BioRhyme:wght@700&family=Cabin&family=Splash&display=swap"
          rel="stylesheet"
        />
        <meta charSet="utf-8" />
      </head>
      <body>
        <NProgressProvider>
          <Script async src="https://www.googletagmanager.com/gtag/js?id=G-PRMRS7BX38" />
          <Script id="google-analytics">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-PRMRS7BX38');
            `}
          </Script>
          <Script
            async
            src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-4778356606512971"
            crossOrigin="anonymous"
          />
          {children}
        </NProgressProvider>
      </body>
    </html>
  );
}

