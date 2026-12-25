const path = require('path');

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  webpack: (config) => {
    config.resolve.alias['@'] = path.resolve(__dirname, 'src');
    return config;
  },
  // Resized images come from Netlify's image service (see src/lib/imageLoader.ts).
  env: {
    NEXT_PUBLIC_IMAGE_CDN: process.env.NETLIFY === 'true' ? '1' : '',
  },
  images: {
    loader: 'custom',
    loaderFile: './src/lib/imageLoader.ts',
  },
};

module.exports = nextConfig;
