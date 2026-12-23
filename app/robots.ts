import type { MetadataRoute } from 'next';

// Static export: written at build time to out/robots.txt.
export const dynamic = 'force-static';

// The preview is closed to search engines (same as the preview's robots.txt).
// At launch: allow crawling here, remove the X-Robots-Tag header in security/headers.json, and list the sitemap.
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: '*', disallow: '/' } };
}
