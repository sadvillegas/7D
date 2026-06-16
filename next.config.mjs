import { withPayload } from '@payloadcms/next/withPayload'

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Keeps output trace resolution anchored to this repo when parent dirs also have lockfiles.
  outputFileTracingRoot: process.cwd(),
  // Payload ships mixed module extensions; this alias map lets Next resolve TS-backed exports.
  webpack: (webpackConfig) => {
    webpackConfig.resolve.extensionAlias = {
      '.cjs': ['.cts', '.cjs'],
      '.js': ['.ts', '.tsx', '.js', '.jsx'],
      '.mjs': ['.mts', '.mjs'],
    }

    return webpackConfig
  },
}

// Wraps Next config with Payload integration (admin, REST, GraphQL route helpers).
export default withPayload(nextConfig, { devBundleServerPackages: false })
