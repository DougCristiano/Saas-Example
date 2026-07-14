"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

import { EmptyState } from "@/components/dashboard/empty-state";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatCurrency, formatDate } from "@/lib/utils";
import type { Transaction, TransactionStatus } from "@/types/metrics";

const STATUS_LABEL: Record<TransactionStatus, string> = {
  completed: "Concluída",
  pending: "Pendente",
  failed: "Falhou",
};

const STATUS_VARIANT: Record<TransactionStatus, "success" | "secondary" | "destructive"> = {
  completed: "success",
  pending: "secondary",
  failed: "destructive",
};

const PAGE_SIZE = 5;

export function TransactionsTable({ transactions }: { transactions: Transaction[] }) {
  const [page, setPage] = useState(1);

  if (transactions.length === 0) {
    return (
      <EmptyState
        title="Nenhuma transação"
        description="Não há transações no período selecionado."
      />
    );
  }

  const totalPages = Math.ceil(transactions.length / PAGE_SIZE);
  const start = (page - 1) * PAGE_SIZE;
  const pageItems = transactions.slice(start, start + PAGE_SIZE);

  return (
    <div className="space-y-3">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Usuário</TableHead>
            <TableHead>Data</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Valor</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {pageItems.map((transaction) => (
            <TableRow key={transaction.id}>
              <TableCell className="font-medium">{transaction.userName}</TableCell>
              <TableCell>{formatDate(transaction.date)}</TableCell>
              <TableCell>
                <Badge variant={STATUS_VARIANT[transaction.status]}>
                  {STATUS_LABEL[transaction.status]}
                </Badge>
              </TableCell>
              <TableCell className="text-right">{formatCurrency(transaction.amount)}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          Página {page} de {totalPages}
        </p>
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="icon"
            aria-label="Página anterior"
            disabled={page === 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            aria-label="Próxima página"
            disabled={page === totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
