import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  typescript: {
    // Ignora los errores de TypeScript únicamente al momento de construir/desplegar
    ignoreBuildErrors: true,
  },
};

export default nextConfig;
