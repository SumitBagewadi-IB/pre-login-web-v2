import type { ReactNode } from 'react';

// Root layout of the documentation pages.
const HEAD_SCRIPT = "document.documentElement.classList.add(\"ds-js\");try{var t=localStorage.getItem(\"dg-theme\");if(t)document.documentElement.setAttribute(\"data-theme\",t)}catch(e){}\nvar q=new URLSearchParams(location.search);if(q.get(\"theme\"))document.documentElement.setAttribute(\"data-theme\",q.get(\"theme\"));if(q.get(\"audit\"))addEventListener(\"DOMContentLoaded\",function(){var x=document.createElement(\"script\");x.src=\"../tools/audit.js\";document.body.appendChild(x)})";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning>
      <head>
        <link rel="stylesheet" href="/dist/design-system.css" precedence="default" />
        <script dangerouslySetInnerHTML={{ __html: HEAD_SCRIPT }} />
      </head>
      <body className="ds-page" suppressHydrationWarning>{children}</body>
    </html>
  );
}
