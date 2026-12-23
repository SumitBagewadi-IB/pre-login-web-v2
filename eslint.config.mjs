import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    rules: {
      // Pages link to each other with plain <a> (full page loads): the design system's script (public/dist/design-system.js)
      // enhances the page once on load and is not router-aware, so client-side <Link> navigation would leave the next page un-enhanced.
      '@next/next/no-html-link-for-pages': 'off',
      // Images are plain <img>: the app is a static export with images.unoptimized, so next/image would add nothing here.
      '@next/next/no-img-element': 'off',
    },
  },
  {
    // The design system's stylesheet is a static file served from public/ (not bundled), linked from the root layouts and the documentation pages (which also link their own docs.css).
    files: ['app/**/layout.tsx', 'app/global-not-found.tsx', 'app/(docs)/docs/**/page.tsx'],
    rules: { '@next/next/no-css-tags': 'off' },
  },
  // Default ignores of eslint-config-next, plus the design system's own files in public/.
  globalIgnores(['.next/**', 'out/**', 'build/**', 'next-env.d.ts', 'public/**']),
]);

export default eslintConfig;
