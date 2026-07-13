import { useQuery, keepPreviousData } from "@tanstack/react-query";
import type { PaginatedResult, UserRow, UsersQueryParams } from "@/types/metrics";

async function fetchUsers(params: UsersQueryParams): Promise<PaginatedResult<UserRow>> {
  const search = new URLSearchParams();
  if (params.q) search.set("q", params.q);
  if (params.sort) search.set("sort", params.sort);
  if (params.order) search.set("order", params.order);
  if (params.page) search.set("page", String(params.page));
  if (params.pageSize) search.set("pageSize", String(params.pageSize));

  const res = await fetch(`/api/users?${search.toString()}`);
  if (!res.ok) {
    throw new Error("Falha ao carregar lista de usuários");
  }
  return res.json();
}

export function usersQueryOptions(params: UsersQueryParams) {
  return {
    queryKey: ["users", params] as const,
    queryFn: () => fetchUsers(params),
    placeholderData: keepPreviousData,
  };
}

export function useUsers(params: UsersQueryParams) {
  return useQuery(usersQueryOptions(params));
}
