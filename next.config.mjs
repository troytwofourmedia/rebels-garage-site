/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
 
  eslint: {
    ignoreDuringBuilds: true,
  },
  // Private client dashboard (public/dashboard.html, generated from the Two Four Media repo)
  async rewrites() {
    return [{ source: '/dashboard', destination: '/dashboard.html' }]
  },
  async headers() {
    return [{ source: '/dashboard', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }, { key: 'Cache-Control', value: 'no-store' }] }]
  },
}

export default nextConfig