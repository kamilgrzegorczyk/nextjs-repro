import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  pageExtensions: ["page.tsx", "page.ts", "page.jsx", "page.js"],
  // webpack: (
  //   config,
  //   { buildId, dev, isServer, defaultLoaders, nextRuntime, webpack }
  // ) => {
  //   console.log('running webpack')
  //   return config
  // },
};

export default nextConfig;
