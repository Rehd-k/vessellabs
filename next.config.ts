import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  turbopack: {
    root: path.join(__dirname),
  },
  serverExternalPackages: ['@prisma/orm-postgres', 'pg', 'temporal-polyfill'],
};

export default nextConfig;
