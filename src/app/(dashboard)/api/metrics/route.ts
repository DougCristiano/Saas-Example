import { NextRequest, NextResponse } from "next/server";
import { getDashboardData } from "@/lib/mock-data";
import type { PeriodOption } from "@/types/metrics";

const VALID_PERIODS: PeriodOption[] = ["7d", "30d", "90d", "custom"];

function isPeriodOption(value: string): value is PeriodOption {
  return VALID_PERIODS.includes(value as PeriodOption);
}

export async function GET(request: NextRequest) {
  const periodParam = request.nextUrl.searchParams.get("period") ?? "30d";
  const period: PeriodOption = isPeriodOption(periodParam) ? periodParam : "30d";

  // Simula latência de rede de um backend real.
  await new Promise((resolve) => setTimeout(resolve, 300));

  const data = getDashboardData(period);
  return NextResponse.json(data);
}
