/** @type {import('next').NextConfig} */
const nextConfig = {
  serverExternalPackages: ["cloudinary"],
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "img.clerk.com",
        pathname: "/**",
      },
    ],
  },
  experimental: {
    // Optimize for large components
    optimizePackageImports: ["framer-motion", "lucide-react"],
  },
};

export default nextConfig;
