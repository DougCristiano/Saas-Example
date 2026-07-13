import { useQuery, keepPreviousData } from "@tanstack/react-query";
import type { PaginatedResult, UserRow, UsersQueryParams } from "@/types/metrics";
import { getUsers } from "@/lib/mock-data";

async function fetchUsers(params: UsersQueryParams): Promise<PaginatedResult<UserRow>> {
  return Promise.resolve(getUsers(params));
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
