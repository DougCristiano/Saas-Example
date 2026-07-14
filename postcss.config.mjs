/** @type {import('postcss-load-config').Config} */

/* Configuração PostCSS para Tailwind v4
 *
 * Em Tailwind v4, o plugin @tailwindcss/postcss substitui o antigo 'tailwindcss'
 * Autoprefixer já é incluído automaticamente (não necessário listar)
 */
const config = {
  plugins: {
    /* Plugin principal do Tailwind v4 (CSS-first)
     * Processa @import "tailwindcss" e @theme em globals.css
     */
    "@tailwindcss/postcss": {},
  },
};

export default config;
