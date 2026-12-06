import type { NextConfig } from "next";

// Statik dışa aktarım (Firebase Hosting uyumlu) yapılandırması
const nextConfig: NextConfig = {
  output: "export",
  agentRules: false,
  images: {
    unoptimized: true,
  },
  experimental: {
    // Site birden çok kök şablon kullandığı için eşleşmeyen adreslerin 404'ü app/global-not-found.tsx'ten gelir
    globalNotFound: true,
  },
};

export default nextConfig;
