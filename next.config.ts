import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Lets the dashboard link to the portal only where the portal is actually served
  env: {
    NEXT_PUBLIC_EMD_PORTAL: process.env.EMD_ZONE_URL ? "on" : "",
    // "emd" signs in through the portal's /emd/api/auth; anything else keeps the browser-only demo
    NEXT_PUBLIC_AUTH_MODE: process.env.AUTH_MODE === "emd" ? "emd" : "demo",
  },
  async rewrites() {
    // The EMD portal is a separate Next.js zone; no rewrite unless its URL is configured
    const emd = process.env.EMD_ZONE_URL;
    if (!emd) return [];
    return [
      { source: "/emd", destination: `${emd}/emd` },
      { source: "/emd/:path*", destination: `${emd}/emd/:path*` },
    ];
  },
  async redirects() {
    // Sign-up is closed for now; old links land on sign-in
    return [{ source: "/signup", destination: "/signin", permanent: false }];
  },
};

export default nextConfig;
