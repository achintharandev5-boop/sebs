import type { NextConfig } from "next";
import createMDX from "@next/mdx";
import { resolveSeoEnvironment } from "./src/config/seo-origin.mjs";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  env: { SEBS_INSIGHTS_BUILD_DATE: new Date().toISOString().slice(0, 10) },
  async headers() {
    return resolveSeoEnvironment().indexable ? [] : [{
      source: "/:path*",
      headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
    }];
  },
  turbopack: {
    rules: {
      "globals.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default createMDX()(nextConfig);
