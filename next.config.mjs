/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  // Configuração condicional por ambiente
  // Em desenvolvimento: servidor dinâmico (pnpm dev funciona)
  // Em produção: static export para GitHub Pages com basePath
  ...(process.env.NODE_ENV === "production" && {
    output: "export",
    basePath: "/saas-example",
    assetPrefix: "/saas-example",
  }),

  // Imagens não otimizadas para static export
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
