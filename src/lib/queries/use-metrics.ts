import { useQuery } from "@tanstack/react-query";
import type { DashboardData, PeriodOption } from "@/types/metrics";

async function fetchDashboardData(period: PeriodOption): Promise<DashboardData> {
  const res = await fetch(`/api/metrics?period=${period}`);
  if (!res.ok) {
    throw new Error("Falha ao carregar métricas do dashboard");
  }
  return res.json();
}

export function metricsQueryOptions(period: PeriodOption) {
  return {
    queryKey: ["dashboard-metrics", period] as const,
    queryFn: () => fetchDashboardData(period),
  };
}

export function useMetrics(period: PeriodOption) {
  return useQuery(metricsQueryOptions(period));
}
