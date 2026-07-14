/* Componente cliente para gerenciar temas (claro/escuro)
 * Wraps next-themes provider para aplicar temas no projeto
 */
"use client";

import { ThemeProvider as NextThemesProvider, type ThemeProviderProps } from "next-themes";

/* Provider de tema usando next-themes
 * Gerencia alternância entre dark/light e persiste escolha do usuário
 * Props repassadas diretamente para NextThemesProvider
 */
export function ThemeProvider({ children, ...props }: ThemeProviderProps) {
  return <NextThemesProvider {...props}>{children}</NextThemesProvider>;
}
