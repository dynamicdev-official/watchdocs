/** @type {import('next').NextConfig} */
const nextConfig = {
  // Produce a self-contained server bundle for slim Docker images
  output: "standalone",
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
}

export default nextConfig
