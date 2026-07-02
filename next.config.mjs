import { withPayload } from '@payloadcms/next/withPayload'

// Next.js validates Server Action requests against the request's own Host,
// which can mismatch behind a reverse proxy (Nginx, Hostinger) that doesn't
// forward the original Host — causing form submissions to fail with a
// generic error. Explicitly allow the real production origin(s) from
// NEXT_PUBLIC_SITE_URL (comma-separated for multiple domains).
const allowedOrigins = (process.env.NEXT_PUBLIC_SITE_URL || '')
  .split(',')
  .map((s) => s.trim().replace(/^https?:\/\//, '').replace(/\/$/, ''))
  .filter(Boolean)

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      // Allow the current site's Wix-hosted brand/device images during migration.
      { protocol: 'https', hostname: 'static.wixstatic.com' },
    ],
  },
  experimental: {
    serverActions: {
      allowedOrigins: allowedOrigins.length ? allowedOrigins : undefined,
    },
  },
}

export default withPayload(nextConfig, { devBundleServerPackages: false })
