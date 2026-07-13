"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { KpiCard } from "@/components/dashboard/kpi-card";
import { RevenueChart, CategoryChart } from "@/components/dashboard/chart-loaders";
import { TransactionsTable } from "@/components/dashboard/transactions-table";
import { WidgetErrorBoundary } from "@/components/dashboard/widget-error-boundary";
import { EmptyState } from "@/components/dashboard/empty-state";
import { useFilterStore } from "@/stores/use-filter-store";
import { useMetrics } from "@/lib/queries/use-metrics";

function KpiGridSkeleton() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {Array.from({ length: 4 }).map((_, i) => (
        <Skeleton key={i} className="h-28 w-full" />
      ))}
    </div>
  );
}

export function DashboardContent() {
  const period = useFilterStore((state) => state.period);
  const { data, isLoading, isError } = useMetrics(period);

  if (isError) {
    throw new Error("Falha ao carregar dados do dashboard");
  }

  if (isLoading || !data) {
    return (
      <div className="space-y-6">
        <KpiGridSkeleton />
        <div className="grid gap-4 lg:grid-cols-3">
          <Skeleton className="h-[380px] lg:col-span-2" />
          <Skeleton className="h-[380px]" />
        </div>
        <Skeleton className="h-[300px] w-full" />
      </div>
    );
  }

  const hasAnyData = data.kpis.length > 0 || data.timeSeries.length > 0;

  if (!hasAnyData) {
    return <EmptyState />;
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {data.kpis.map((metric, index) => (
          <KpiCard key={metric.id} metric={metric} index={index} />
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Receita ao longo do tempo</CardTitle>
          </CardHeader>
          <CardContent>
            <WidgetErrorBoundary label="Gráfico de receita">
              <RevenueChart data={data.timeSeries} />
            </WidgetErrorBoundary>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Distribuição por categoria</CardTitle>
          </CardHeader>
          <CardContent>
            <WidgetErrorBoundary label="Gráfico de categorias">
              <CategoryChart data={data.categories} />
            </WidgetErrorBoundary>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Últimas transações</CardTitle>
        </CardHeader>
        <CardContent>
          <WidgetErrorBoundary label="Tabela de transações">
            <TransactionsTable transactions={data.transactions} />
          </WidgetErrorBoundary>
        </CardContent>
      </Card>
    </div>
  );
}
