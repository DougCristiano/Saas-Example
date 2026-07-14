import type { Config } from "tailwindcss";

/* Configuração do Tailwind CSS v4 (CSS-first)
 *
 * IMPORTANTE: Cores customizadas agora são definidas em src/app/globals.css via @theme
 * Não defina cores aqui - elas vêm do CSS!
 */
const config: Config = {
  /* Dark mode via classe CSS .dark (aplicado por next-themes) */
  darkMode: "class",

  theme: {
    extend: {
      /* Container responsivo customizado */
      container: {
        center: true,
        padding: "2rem",
        screens: {
          "2xl": "1400px",
        },
      },

      /* Border radius usando variável CSS --radius para consistência */
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },

      /* Animações para componentes Radix UI (accordion)
       * Necessário manter aqui pois requer acesso a variáveis Radix
       */
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },

  /* Plugin para animações (compatível com v4) */
  plugins: [require("tailwindcss-animate")],
};

export default config;
