import type { NextConfig } from 'next';
const nextConfig: NextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [{ source: '/option-b', destination: '/', permanent: true }];
  },
};
export default nextConfig;
