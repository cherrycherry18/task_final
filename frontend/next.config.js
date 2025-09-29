/** @type {import('next').NextConfig} */
const nextConfig = {
  // Enable SPA mode
  trailingSlash: true,
  
  // API rewrites for backend communication
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: 'http://localhost:4000/api/:path*',
      },
      {
        source: '/assets/:path*',
        destination: 'http://localhost:4000/assets/:path*',
      },
    ];
  },
  
  // Image optimization
  images: {
    domains: ['localhost'],
    unoptimized: true
  }
};

module.exports = nextConfig;