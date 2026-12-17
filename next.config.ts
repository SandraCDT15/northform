import type { NextConfig } from "next";

const repositoryPath = process.env.NEXT_PUBLIC_BASE_PATH?.replace(
  /^\/+|\/+$/g,
  "",
);
const basePath = repositoryPath ? `/${repositoryPath}` : "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: false,
  partialPrefetching: false,
  images: {
    loader: "custom",
    loaderFile: "./image-loader.ts",
    imageSizes: [320, 480],
    deviceSizes: [640, 768, 1024, 1280, 1600, 1920],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
