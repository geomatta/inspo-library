import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
    reactCompiler: true,
    reactStrictMode: true,
    poweredByHeader: false,
    cacheComponents: true,
};

export default nextConfig;
