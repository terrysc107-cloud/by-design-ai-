/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ['geist'],
  async redirects() {
    // /medical (done-for-you lane page) retired 2026-12-16; the offer lives on /coaching.
    return [{ source: '/medical', destination: '/coaching', permanent: true }]
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'd8j0ntlcm91z4.cloudfront.net',
      },
    ],
  },
}

export default nextConfig
