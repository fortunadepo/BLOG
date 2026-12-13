import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Treści MDX czytamy jako pliki tekstowe (gray-matter + @mdx-js/mdx evaluate).
  // Nie używamy @next/mdx w turbopack: remarkPlugins nie są serializowalne.
  pageExtensions: ["js", "jsx", "md", "mdx", "ts", "tsx"],
  cacheComponents: true,
  partialPrefetching: true,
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
