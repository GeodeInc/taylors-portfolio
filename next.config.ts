import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  turbopack: {
    root: path.resolve(__dirname),
  },
  // Heat Transfer Dashboard and the 2026 Year in Review are separate static Next exports
  // living in public/heat-transfer/ and public/year-in-review/
  async rewrites() {
    return [
      { source: "/heat-transfer", destination: "/heat-transfer/index.html" },
      { source: "/heat-transfer/", destination: "/heat-transfer/index.html" },
      { source: "/year-in-review", destination: "/year-in-review/index.html" },
      { source: "/year-in-review/", destination: "/year-in-review/index.html" },
    ];
  },
};

export default nextConfig;
