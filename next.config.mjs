/** @type {import('next').NextConfig} */
const nextConfig = {
  async headers() {
    return [
      {
        // Basic browser protections on every page
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
      {
        // Cache static assets (images, fonts, icons) for 1 year
        source: '/:all*(svg|jpg|jpeg|png|webp|ico|woff|woff2)',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
        ],
      },
      {
        // Cache JS and CSS chunks for 1 year (they are content-hashed by Next.js)
        source: '/_next/static/:path*',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
        ],
      },
    ]
  },
  async redirects() {
    return [
      // Old static HTML pages → new Next.js routes
      { source: '/index.html', destination: '/', permanent: true },
      { source: '/blog.html', destination: '/blog', permanent: true },
      { source: '/blog-linkedin-dms.html', destination: '/blog', permanent: true },
      { source: '/blog-geo-vs-seo.html', destination: '/blog/geo-vs-seo', permanent: true },
      { source: '/blog-ai-overviews.html', destination: '/blog/ai-overviews', permanent: true },
      { source: '/blog-meta-ai-ads.html', destination: '/blog/meta-ai-ads', permanent: true },
      { source: '/blog-aeo.html', destination: '/blog/aeo', permanent: true },
      { source: '/blog-youtube.html', destination: '/blog', permanent: true },
      { source: '/blog-pmax.html', destination: '/blog', permanent: true },
      { source: '/blog-local-seo.html', destination: '/blog', permanent: true },
      { source: '/blog-boost365.html', destination: '/blog', permanent: true },
      { source: '/pillar1-branding.html', destination: '/#services', permanent: true },
      { source: '/pillar2-optimization.html', destination: '/#services', permanent: true },
      { source: '/pillar3-outreach.html', destination: '/#services', permanent: true },
      { source: '/pillar4-sales.html', destination: '/#services', permanent: true },
      { source: '/pillar5-tracking.html', destination: '/#services', permanent: true },
      // Short placeholder posts removed in Oct 2026
      { source: '/blog/:slug(pmax|linkedin-dms|local-seo|youtube|boost365)', destination: '/blog', permanent: true },
      { source: '/services/web-design', destination: '/services/website-design', permanent: true },
      { source: '/playbook-access.html', destination: '/playbook/access', permanent: true },
    ]
  },
};

export default nextConfig;
