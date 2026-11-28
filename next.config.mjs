/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    // Add your Strapi media host here when you connect Strapi, e.g.:
    // remotePatterns: [{ protocol: "https", hostname: "cms.learnkul.com" }],
    remotePatterns: [],
  },
};

export default nextConfig;
