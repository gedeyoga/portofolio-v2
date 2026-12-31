import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
];

// next.config berjalan di Node sebelum app config termuat; satu-satunya
// pengecualian membaca process.env di luar src/config.
const apiUrl = process.env.CONTENT_API_URL ? new URL(process.env.CONTENT_API_URL) : null;
// Standalone hanya untuk image Docker. Lokal & e2e memakai `next start` biasa
// agar public/ dan .next/static tetap ikut terlayani tanpa copy manual.
const standalone = process.env.BUILD_STANDALONE === "1";

const nextConfig: NextConfig = {
  ...(standalone ? { output: "standalone" as const } : {}),
  // Next 16 memblokir asset dev untuk origin selain hostname server.
  // Diperlukan agar HP di jaringan lokal bisa menghidrasi UI (menu & tema).
  allowedDevOrigins: ["192.168.1.2", "**"],
  poweredByHeader: false,
  images: {
    remotePatterns: apiUrl
      ? [
          {
            protocol: apiUrl.protocol === "https:" ? "https" : "http",
            hostname: apiUrl.hostname,
            pathname: "/**",
          },
        ]
      : [],
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
