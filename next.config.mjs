/** @type {import('next').NextConfig} */
const nextConfig = {
  reactCompiler: true,
  // Short, guessable URLs point at the real pages.
  async redirects() {
    return [
      { source: "/expertise", destination: "/services", permanent: true },
      { source: "/ahmedabad", destination: "/marketing-agency-in-ahmedabad", permanent: true },
      { source: "/blog", destination: "/insights", permanent: true },
    ];
  },
  images: {
    deviceSizes: [480, 640, 768, 1024, 1280, 1536],
    imageSizes: [16, 32, 48, 64, 96, 128, 256],
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};

export default nextConfig;
