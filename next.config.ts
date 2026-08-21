import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Allow the LAN IP used during development to load /_next dev resources
  // (client JS chunks + HMR). Without this, opening the app via the network
  // IP blocks hydration, so event handlers like onClick never bind.
  allowedDevOrigins: ["10.192.147.242"],
};

export default nextConfig;
