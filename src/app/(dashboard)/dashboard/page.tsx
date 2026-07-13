import type { Metadata } from "next";
import { dehydrate, HydrationBoundary } from "@tanstack/react-query";

import { getQueryClient } from "@/lib/query-client";
import { metricsQueryOptions } from "@/lib/queries/use-metrics";
import { getDashboardData } from "@/lib/mock-data";
import { DashboardContent } from "@/components/dashboard/dashboard-content";

export const metadata: Metadata = {
  title: "Visão geral",
};

const DEFAULT_PERIOD = "30d" as const;

export default async function DashboardPage() {
  const queryClient = getQueryClient();

  // Prefetch no servidor chamando a função de dados diretamente (sem round-trip
  // HTTP para a própria rota) e populando a queryKey usada pelo cliente — o
  // QueryClient do cliente reidrata esse cache e fica pronto para revalidar
  // quando o usuário trocar o filtro de período.
  await queryClient.prefetchQuery({
    ...metricsQueryOptions(DEFAULT_PERIOD),
    queryFn: () => Promise.resolve(getDashboardData(DEFAULT_PERIOD)),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <DashboardContent />
    </HydrationBoundary>
  );
}
