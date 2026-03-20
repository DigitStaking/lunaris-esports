import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "yndvpimdiizeyljkvcto.supabase.co",
      },
    ],
    dangerouslyAllowLocalIP: true,
  },
};

export default nextConfig;