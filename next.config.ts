import type { NextConfig } from "next";
import createMDX from "@next/mdx";
import { resolveSeoEnvironment } from "./src/config/seo-origin.mjs";
import { keyPath } from "./src/config/indexnow.mjs";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  env: { SEBS_INSIGHTS_BUILD_DATE: new Date().toISOString().slice(0, 10) },
  async headers() {
    if (!resolveSeoEnvironment().indexable) return [{
      source: "/:path*",
      headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
    }];
    // The deployment job checks the production alias before submitting changes.
    const revision = process.env.VERCEL_GIT_COMMIT_SHA;
    return revision && /^[a-f0-9]{40}$/.test(revision) ? [{
      source: keyPath,
      headers: [
        { key: "X-IndexNow-Revision", value: revision },
        { key: "Cache-Control", value: "no-store" },
      ],
    }] : [];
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
