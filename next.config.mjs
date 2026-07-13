/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  output: "export",
  images: {
    unoptimized: true,
  },
  // Se estiver rodando em project page do GitHub Pages (https://user.github.io/repo-name/),
  // descomente as linhas abaixo e substitua "repo-name" pelo nome do seu repositório.
  // Para user/org pages (https://user.github.io/), deixe as linhas comentadas.
  // basePath: "/repo-name",
  // assetPrefix: "/repo-name/",
};

export default nextConfig;
