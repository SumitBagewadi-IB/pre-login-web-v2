import type { Metadata, Viewport } from 'next';
import { Header } from '@/components/Header';
import { PageScripts } from '@/components/PageScripts';

// Used for every address that matches no route. The app has two root layouts ((site) and (docs)), so there is no single
// layout to build a 404 from (see next.config.ts). Next.js adds the robots noindex tag to 404 pages.
export const metadata: Metadata = {
  title: 'Page not found | Indiabulls Securities',
  description: 'The page you are looking for does not exist.',
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#FFFFFF' },
    { media: '(prefers-color-scheme: dark)', color: '#131316' },
  ],
  viewportFit: 'cover',
};

const HEAD_SCRIPT =
  "document.documentElement.classList.add('ds-js');try{var t=localStorage.getItem('ds-theme')||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');document.documentElement.setAttribute('data-theme',t)}catch(e){}";

export default function GlobalNotFound() {
  return (
    <html lang="en-IN" data-theme="light" suppressHydrationWarning>
      <head>
        <link rel="stylesheet" href="/dist/design-system.css" precedence="default" />
        <script dangerouslySetInnerHTML={{ __html: HEAD_SCRIPT }} />
      </head>
      <body className="ds-page" suppressHydrationWarning>
        <a className="ds-skip" href="#main">Skip to main content</a>
        <Header />
        <div className="ds-wrap">
          <div className="ds-layout ds-layout--full ds-layout--spacious">
            <main id="main">
              <h1>Page not found</h1>
              <p>The page you are looking for does not exist or has moved.</p>
              <p>
                <a className="ds-link" href="/">Back to the home page</a>
              </p>
            </main>
          </div>
        </div>
        <PageScripts srcs={['/dist/design-system.js']} />
      </body>
    </html>
  );
}
