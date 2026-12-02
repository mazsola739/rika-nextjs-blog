import type { NextConfig } from 'next';

/**
 * Next.js configuration. The site is built as a static export for GitHub Pages;
 * see the Deployment section of the README for how the base path is set.
 */
const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Static export: `next build` writes plain HTML, CSS and JS files to `out/`, which GitHub Pages hosts.
  output: 'export',
  // Path prefix on GitHub Pages (`/rika-nextjs-blog`), set by the deploy workflow; empty locally.
  basePath: process.env.NEXT_PUBLIC_BASE_PATH ?? '',
  // `/about` is written as `about/index.html`, so a static host always finds the page.
  trailingSlash: true,
  images: {
    // There is no image optimizer on a static host, so Lorem Picsum resizes the cover images.
    loader: 'custom',
    loaderFile: './src/utils/imageLoader.ts',
    // The layout is at most 1216px wide, so the default 2048px and 3840px versions are never needed.
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
  },
};

export default nextConfig;
