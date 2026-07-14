"use client";

import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";

import { EmptyState } from "@/components/dashboard/empty-state";
import { formatCurrency } from "@/lib/utils";
import type { CategoryBreakdown } from "@/types/metrics";

const COLORS = [
  "hsl(var(--primary))",
  "hsl(var(--success))",
  "hsl(210 40% 60%)",
  "hsl(280 40% 60%)",
  "hsl(30 80% 60%)",
];

/* Tooltip customizado para o gráfico de pizza
 * Exibe nome e valor formatado ao passar mouse
 */
function ChartTooltip({
  active,
  payload,
}: {
  active?: boolean;
  payload?: { name: string; value: number }[];
}) {
  if (!active || !payload?.length) return null;

  /* Non-null assertion seguro: garantido por checagem acima
   * Se payload?.length é truthy, payload[0] sempre existe
   */
  const entry = payload[0]!;

  return (
    <div className="rounded-md border bg-popover p-3 text-sm shadow-md">
      <p className="font-medium">{entry.name}</p>
      <p className="text-muted-foreground">{formatCurrency(entry.value)}</p>
    </div>
  );
}

export default function CategoryChart({ data }: { data: CategoryBreakdown[] }) {
  if (data.length === 0) {
    return (
      <EmptyState
        title="Sem dados de categoria"
        description="Ajuste o período para ver a distribuição."
      />
    );
  }

  return (
    <ResponsiveContainer width="100%" height={320}>
      <PieChart>
        <Pie
          data={data}
          dataKey="value"
          nameKey="category"
          innerRadius={70}
          outerRadius={110}
          paddingAngle={2}
        >
          {data.map((entry, index) => (
            <Cell key={entry.category} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip content={<ChartTooltip />} />
      </PieChart>
    </ResponsiveContainer>
  );
}
