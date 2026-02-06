import type { NextConfig } from "next";
import nextI18NextConfig from "./next-i18next.config.js";

const nextConfig: NextConfig = {
  i18n: nextI18NextConfig.i18n,
  turbopack: {
    root: __dirname,
  },
  async redirects() {
    return [
      {
        source: "/",
        destination: "/docs/v1/getting-started",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
