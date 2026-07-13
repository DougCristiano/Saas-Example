"use client";

import dynamic from "next/dynamic";

import { Skeleton } from "@/components/ui/skeleton";

// Recharts depende do DOM (measurements via ResizeObserver) — não há ganho de
// SEO/LCP em renderizar esses gráficos no servidor, então carregamos só no
// cliente para não hidratar a lib inteira no primeiro request.
export const RevenueChart = dynamic(() => import("@/components/dashboard/revenue-chart"), {
  ssr: false,
  loading: () => <Skeleton className="h-[320px] w-full" />,
});

export const CategoryChart = dynamic(() => import("@/components/dashboard/category-chart"), {
  ssr: false,
  loading: () => <Skeleton className="h-[320px] w-full" />,
});
