/** @type {import('next').NextConfig} */
const nextConfig = {
  // Required for the production Docker image (see Dockerfile)
  output: 'standalone',
}
export default nextConfig
