"use client";

import { ArrowDown, ArrowUp, ArrowUpDown, ChevronLeft, ChevronRight, Search } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

import { EmptyState } from "@/components/dashboard/empty-state";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useUsers } from "@/lib/queries/use-users";
import { formatCurrency, formatDate } from "@/lib/utils";
import type { UserRow, UsersQueryParams } from "@/types/metrics";

const PAGE_SIZE = 10;

const PLAN_LABEL: Record<UserRow["plan"], string> = {
  free: "Free",
  pro: "Pro",
  enterprise: "Enterprise",
};

const SORTABLE_COLUMNS: { key: keyof UserRow; label: string }[] = [
  { key: "name", label: "Nome" },
  { key: "plan", label: "Plano" },
  { key: "signupDate", label: "Cadastro" },
  { key: "totalSpent", label: "Total gasto" },
];

function readParams(
  searchParams: URLSearchParams
): Required<Pick<UsersQueryParams, "q" | "sort" | "order" | "page">> {
  return {
    q: searchParams.get("q") ?? "",
    sort: (searchParams.get("sort") as keyof UserRow) || "signupDate",
    order: (searchParams.get("order") as "asc" | "desc") || "desc",
    page: Number(searchParams.get("page") ?? 1),
  };
}

export function UsersDataTable() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { q, sort, order, page } = readParams(searchParams);

  const [searchInput, setSearchInput] = useState(q);

  // Reflete filtros na URL (searchParams), não só em estado local — permite
  // compartilhar o link e o Server Component da página lê o mesmo estado.
  function updateParams(next: Partial<{ q: string; sort: string; order: string; page: number }>) {
    const params = new URLSearchParams(searchParams.toString());
    const merged = { q, sort, order, page: String(page), ...next };

    Object.entries(merged).forEach(([key, value]) => {
      if (value === undefined || value === "" || value === null) {
        params.delete(key);
      } else {
        params.set(key, String(value));
      }
    });

    router.push(`/dashboard/usuarios?${params.toString()}`);
  }

  useEffect(() => {
    const timeout = setTimeout(() => {
      if (searchInput !== q) {
        updateParams({ q: searchInput, page: 1 });
      }
    }, 300);
    return () => clearTimeout(timeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchInput]);

  const { data, isLoading, isError } = useUsers({ q, sort, order, page, pageSize: PAGE_SIZE });

  if (isError) {
    throw new Error("Falha ao carregar usuários");
  }

  function toggleSort(column: keyof UserRow) {
    if (sort === column) {
      updateParams({ order: order === "asc" ? "desc" : "asc" });
    } else {
      updateParams({ sort: column, order: "asc" });
    }
  }

  const totalPages = data ? Math.max(1, Math.ceil(data.total / PAGE_SIZE)) : 1;

  return (
    <div className="space-y-4">
      <div className="relative max-w-sm">
        <Search
          className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
          aria-hidden="true"
        />
        <Input
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          placeholder="Buscar por nome ou email..."
          className="pl-9"
          aria-label="Buscar usuários"
        />
      </div>

      {isLoading && !data ? (
        <div className="space-y-2">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} className="h-12 w-full" />
          ))}
        </div>
      ) : !data || data.items.length === 0 ? (
        <EmptyState
          title="Nenhum usuário encontrado"
          description="Tente ajustar a busca ou os filtros."
        />
      ) : (
        <>
          <Table>
            <TableHeader>
              <TableRow>
                {SORTABLE_COLUMNS.map((column) => (
                  <TableHead key={column.key}>
                    <button
                      type="button"
                      onClick={() => toggleSort(column.key)}
                      className="flex items-center gap-1 font-medium hover:text-foreground"
                    >
                      {column.label}
                      {sort === column.key ? (
                        order === "asc" ? (
                          <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                        ) : (
                          <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                        )
                      ) : (
                        <ArrowUpDown className="h-3.5 w-3.5 opacity-40" aria-hidden="true" />
                      )}
                    </button>
                  </TableHead>
                ))}
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.items.map((user) => (
                <TableRow key={user.id}>
                  <TableCell>
                    <div className="font-medium">{user.name}</div>
                    <div className="text-xs text-muted-foreground">{user.email}</div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">{PLAN_LABEL[user.plan]}</Badge>
                  </TableCell>
                  <TableCell>{formatDate(user.signupDate)}</TableCell>
                  <TableCell>{formatCurrency(user.totalSpent)}</TableCell>
                  <TableCell>
                    <Badge variant={user.status === "active" ? "success" : "secondary"}>
                      {user.status === "active" ? "Ativo" : "Inativo"}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              {data.total} usuário{data.total === 1 ? "" : "s"} — página {page} de {totalPages}
            </p>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="icon"
                aria-label="Página anterior"
                disabled={page <= 1}
                onClick={() => updateParams({ page: page - 1 })}
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                aria-label="Próxima página"
                disabled={page >= totalPages}
                onClick={() => updateParams({ page: page + 1 })}
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
