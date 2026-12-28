import type { NextConfig } from 'next';
import { basePath } from './src/constants/site';

const nextConfig: NextConfig = {
  output: 'export',
  basePath,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
