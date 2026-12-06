import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Resized copies for visitors at high quality; originals in /public are never changed.
    qualities: [75, 90],
    // Case-study stills fall back to YouTube thumbnails until real stills are supplied.
    remotePatterns: [{ protocol: "https", hostname: "i.ytimg.com", pathname: "/vi/**" }],
  },
  // Old Squarespace URLs, sent permanently (308) to their new pages.
  async redirects() {
    return [
      { source: "/portfolio", destination: "/work", permanent: true },
      { source: "/experience", destination: "/about", permanent: true },
      { source: "/polaroid", destination: "/photography", permanent: true },
      { source: "/polaroid/:path*", destination: "/photography", permanent: true },
      { source: "/portfolio/:path*", destination: "/work", permanent: true },
      { source: "/experience/:path*", destination: "/about", permanent: true },
      // Squarespace duplicate-page slugs and its default home path
      { source: "/home", destination: "/", permanent: true },
      { source: "/about-1", destination: "/about", permanent: true },
      { source: "/contact-1", destination: "/contact", permanent: true },
      // The production Vercel address sends visitors to the real domain. Preview deployments
      // use their own nathanminetti-site-git-… addresses, so they are not affected.
      {
        source: "/:path*",
        has: [{ type: "host", value: "nathanminetti-site.vercel.app" }],
        destination: "https://nathanminetti.com/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
