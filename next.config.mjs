/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [{ protocol: 'https', hostname: 'avatars.githubusercontent.com' }],
  },
  // Old multi-page URLs now point at sections of the single-page portfolio.
  async redirects() {
    return [
      { source: '/about', destination: '/#about', permanent: false },
      { source: '/skills', destination: '/#skills', permanent: false },
      { source: '/experience', destination: '/#experience', permanent: false },
      { source: '/projects', destination: '/#projects', permanent: false },
      { source: '/projects/:slug', destination: '/#projects', permanent: false },
      { source: '/contact', destination: '/#contact', permanent: false },
    ]
  },
}

export default nextConfig
