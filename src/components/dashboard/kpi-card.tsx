"use client";

import { animate, motion, useMotionValue, useTransform } from "framer-motion";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { useEffect, useRef } from "react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn, formatCurrency, formatNumber, formatPercentage } from "@/lib/utils";
import type { KpiMetric } from "@/types/metrics";

function formatByUnit(value: number, unit: KpiMetric["unit"]) {
  if (unit === "currency") return formatCurrency(value);
  if (unit === "percentage") return `${value.toFixed(1)}%`;
  return formatNumber(Math.round(value));
}

function AnimatedValue({ value, unit }: { value: number; unit: KpiMetric["unit"] }) {
  const motionValue = useMotionValue(0);
  const rounded = useTransform(motionValue, (latest) => formatByUnit(latest, unit));
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const controls = animate(motionValue, value, { duration: 1, ease: "easeOut" });
    return controls.stop;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  useEffect(
    () =>
      rounded.on("change", (latest) => {
        if (ref.current) ref.current.textContent = latest;
      }),
    [rounded]
  );

  return <span ref={ref}>{formatByUnit(0, unit)}</span>;
}

export function KpiCard({ metric, index = 0 }: { metric: KpiMetric; index?: number }) {
  const change =
    metric.previousValue === 0
      ? 0
      : ((metric.value - metric.previousValue) / metric.previousValue) * 100;
  const isPositive = change >= 0;
  const isGoodTrend = metric.id === "churn" ? !isPositive : isPositive;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
    >
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">
            {metric.label}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">
            <AnimatedValue value={metric.value} unit={metric.unit} />
          </div>
          <div
            className={cn(
              "mt-1 flex items-center gap-1 text-xs font-medium",
              isGoodTrend ? "text-success" : "text-destructive"
            )}
          >
            {isPositive ? (
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <ArrowDownRight className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            <span>{formatPercentage(Math.abs(change))} vs. período anterior</span>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
