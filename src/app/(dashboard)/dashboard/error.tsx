"use client";

import { AlertTriangle } from "lucide-react";
import { useEffect } from "react";

import { Button } from "@/components/ui/button";

export default function DashboardError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex flex-col items-center justify-center gap-4 py-24 text-center">
      <AlertTriangle className="h-8 w-8 text-destructive" aria-hidden="true" />
      <div>
        <p className="text-lg font-semibold">Não foi possível carregar o dashboard</p>
        <p className="text-sm text-muted-foreground">Tente novamente em instantes.</p>
      </div>
      <Button onClick={reset}>Tentar novamente</Button>
    </div>
  );
}
