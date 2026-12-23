/** @type {import('next').NextConfig} */
const nextConfig = {
  // The apps call it Writing; the old address keeps working for links already out there.
  async redirects() {
    return [{ source: '/docs/devotionals', destination: '/docs/writing', permanent: true }]
  },
  // The proxy sends these too. They are repeated here so that a file it lets through can't fall
  // back to the public Cache-Control static files get.
  async headers() {
    return [
      {
        source: '/downloads/kjv/:path*',
        headers: [
          { key: 'Cache-Control', value: 'private, no-store' },
          { key: 'X-Robots-Tag', value: 'noindex, nofollow' },
        ],
      },
    ]
  },
}

module.exports = nextConfig
