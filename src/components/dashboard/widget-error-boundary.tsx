"use client";

import { Component, type ReactNode } from "react";
import { AlertTriangle } from "lucide-react";

type Props = {
  children: ReactNode;
  label: string;
};

type State = {
  hasError: boolean;
};

// Isola falhas por widget: um gráfico ou tabela quebrado não deve derrubar a
// página inteira (App Router `error.tsx` só cobre a árvore de rota).
export class WidgetErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: unknown) {
    console.error("Falha ao renderizar widget:", this.props.label, error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex flex-col items-center justify-center gap-2 rounded-md border border-dashed p-8 text-center">
          <AlertTriangle className="h-5 w-5 text-destructive" aria-hidden="true" />
          <p className="text-sm text-muted-foreground">
            Não foi possível carregar &quot;{this.props.label}&quot;.
          </p>
        </div>
      );
    }
    return this.props.children;
  }
}
