"use client";

import { Calendar } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useFilterStore } from "@/stores/use-filter-store";
import type { PeriodOption } from "@/types/metrics";

const PERIOD_LABELS: Record<PeriodOption, string> = {
  "7d": "Últimos 7 dias",
  "30d": "Últimos 30 dias",
  "90d": "Últimos 90 dias",
  custom: "Período personalizado",
};

export function PeriodFilter() {
  const period = useFilterStore((state) => state.period);
  const setPeriod = useFilterStore((state) => state.setPeriod);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" className="gap-2">
          <Calendar className="h-4 w-4" aria-hidden="true" />
          {PERIOD_LABELS[period]}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {(Object.keys(PERIOD_LABELS) as PeriodOption[]).map((option) => (
          <DropdownMenuItem key={option} onSelect={() => setPeriod(option)}>
            {PERIOD_LABELS[option]}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
