import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // يسمح بمعاينة التطبيق داخل بيئة المعاينة السحابية
  allowedDevOrigins: ["*.e2b.app", "localhost", "127.0.0.1"],
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "picsum.photos" },
      { protocol: "https", hostname: "fastly.picsum.photos" },
      { protocol: "https", hostname: "api.dicebear.com" },
      { protocol: "https", hostname: "lh3.googleusercontent.com" },
      { protocol: "https", hostname: "*.supabase.co" },
    ],
  },
};

export default nextConfig;
