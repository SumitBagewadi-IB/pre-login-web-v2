import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Static files in ./out: can be hosted on Vercel, Cloudflare or any static host (hosting is not decided).
  output: 'export',
  reactStrictMode: true,
  poweredByHeader: false,
  images: { unoptimized: true },
  // Multiple root layouts ((site) and (docs)) have no single layout to build a 404 from: app/global-not-found.tsx is used instead.
  experimental: { globalNotFound: true },
};

export default nextConfig;
