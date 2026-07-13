import { create } from "zustand";
import type { PeriodOption } from "@/types/metrics";

type FilterState = {
  period: PeriodOption;
  category: string | null;
  setPeriod: (period: PeriodOption) => void;
  setCategory: (category: string | null) => void;
};

// Zustand cobre apenas estado de UI efêmero (filtros de período/categoria).
// Tema fica com next-themes (preferência persistente, evita flash no SSR).
export const useFilterStore = create<FilterState>((set) => ({
  period: "30d",
  category: null,
  setPeriod: (period) => set({ period }),
  setCategory: (category) => set({ category }),
}));
