/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static files in ./out: can be hosted on Vercel, Cloudflare or any static host (hosting is not decided).
  output: 'export',
  trailingSlash: false,
  reactStrictMode: true,
  poweredByHeader: false,
  images: { unoptimized: true },
  turbopack: { root: import.meta.dirname },
};
export default nextConfig;
