import { withPayload } from '@payloadcms/next/withPayload'

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      // Allow the current site's Wix-hosted brand/device images during migration.
      { protocol: 'https', hostname: 'static.wixstatic.com' },
    ],
  },
}

export default withPayload(nextConfig, { devBundleServerPackages: false })
