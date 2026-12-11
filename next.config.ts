import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    // Sign-up is closed for now; old links land on sign-in
    return [{ source: "/signup", destination: "/signin", permanent: false }];
  },
};

export default nextConfig;
