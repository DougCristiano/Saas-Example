import { HydrationBoundary, dehydrate } from "@tanstack/react-query";
import type { Metadata } from "next";

import { UsersDataTable } from "@/components/dashboard/users-data-table";
import { getUsers } from "@/lib/mock-data";
import { usersQueryOptions } from "@/lib/queries/use-users";
import { getQueryClient } from "@/lib/query-client";
import type { UserRow } from "@/types/metrics";

export const metadata: Metadata = {
  title: "Usuários",
};

type SearchParams = {
  q?: string;
  sort?: string;
  order?: string;
  page?: string;
};

const PAGE_SIZE = 10;

export default async function UsuariosPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const params = {
    q: searchParams.q,
    sort: (searchParams.sort as keyof UserRow) || "signupDate",
    order: (searchParams.order as "asc" | "desc") || "desc",
    page: searchParams.page ? Number(searchParams.page) : 1,
    pageSize: PAGE_SIZE,
  };

  const queryClient = getQueryClient();

  await queryClient.prefetchQuery({
    ...usersQueryOptions(params),
    queryFn: () => Promise.resolve(getUsers(params)),
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Usuários</h1>
        <p className="text-sm text-muted-foreground">
          Busque, ordene e navegue pela base completa de usuários.
        </p>
      </div>
      <HydrationBoundary state={dehydrate(queryClient)}>
        <UsersDataTable />
      </HydrationBoundary>
    </div>
  );
}
