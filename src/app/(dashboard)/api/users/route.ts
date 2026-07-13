import { NextRequest, NextResponse } from "next/server";
import { getUsers } from "@/lib/mock-data";
import type { UserRow } from "@/types/metrics";

export async function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;

  await new Promise((resolve) => setTimeout(resolve, 250));

  const result = getUsers({
    q: params.get("q") ?? undefined,
    sort: (params.get("sort") as keyof UserRow) ?? undefined,
    order: (params.get("order") as "asc" | "desc") ?? undefined,
    page: params.get("page") ? Number(params.get("page")) : undefined,
    pageSize: params.get("pageSize") ? Number(params.get("pageSize")) : undefined,
  });

  return NextResponse.json(result);
}
