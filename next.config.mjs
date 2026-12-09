/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Keep development and production artifacts separate. This prevents an
  // active `next dev` process from reading chunks replaced by `next build`.
  distDir: process.env.NODE_ENV === "development" ? ".next-dev" : ".next",
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
  },
  async headers() {
    return [{
      source: "/downloads/Docelix-Product-Guide.pdf",
      headers: [
        { key: "Content-Type", value: "application/pdf" },
        { key: "Content-Disposition", value: 'attachment; filename="Docelix-Product-Guide.pdf"' },
      ],
    }];
  },
  async redirects() {
    return [
      { source: "/guide", destination: "/downloads/Docelix-Product-Guide.pdf", permanent: false },
      { source: "/einsatzbereiche", destination: "/de/solutions", permanent: true },
    ];
  },
};

export default nextConfig;
