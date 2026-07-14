import { getDashboardData } from "@/lib/mock-data";
import type { DashboardData, PeriodOption } from "@/types/metrics";
import { useQuery } from "@tanstack/react-query";

async function fetchDashboardData(period: PeriodOption): Promise<DashboardData> {
  return Promise.resolve(getDashboardData(period));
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
