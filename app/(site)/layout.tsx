import type { ReactNode } from 'react';

// Root layout of the site pages.
const HEAD_SCRIPT = "document.documentElement.classList.add('ds-js');try{var t=localStorage.getItem('ds-theme')||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');document.documentElement.setAttribute('data-theme',t)}catch(e){}";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN" data-theme="light" suppressHydrationWarning>
      <head>
        <link crossOrigin="" href="https://image.ibullssecurities.com" rel="preconnect" />
        <link as="font" crossOrigin="" href="/dist/fonts/inter-latin.woff2" rel="preload" type="font/woff2" />
        <link rel="stylesheet" href="/dist/design-system.css" precedence="default" />
        <script dangerouslySetInnerHTML={{ __html: HEAD_SCRIPT }} />
      </head>
      <body className="ds-page" suppressHydrationWarning>{children}</body>
    </html>
  );
}
