/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Next.js 16 defaults to only quality 75; keep the 100 used by the hero image.
    qualities: [75, 100],
  },
  turbopack: {
    rules: {
      "*.md": {
        type: "text",
      },
    },
  },
};

export default nextConfig;
