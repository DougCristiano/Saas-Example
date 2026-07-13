export type KpiUnit = "currency" | "percentage" | "number";

export type KpiMetric = {
  id: string;
  label: string;
  value: number;
  previousValue: number;
  unit: KpiUnit;
};

export type TimeSeriesPoint = {
  date: string; // ISO
  revenue: number;
  users: number;
};

export type TransactionStatus = "completed" | "pending" | "failed";

export type Transaction = {
  id: string;
  userName: string;
  amount: number;
  status: TransactionStatus;
  date: string; // ISO
};

export type CategoryBreakdown = {
  category: string;
  value: number;
};

export type UserRow = {
  id: string;
  name: string;
  email: string;
  plan: "free" | "pro" | "enterprise";
  signupDate: string; // ISO
  status: "active" | "inactive";
  totalSpent: number;
};

export type PeriodOption = "7d" | "30d" | "90d" | "custom";

export type PaginatedResult<T> = {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
};

export type UsersQueryParams = {
  q?: string;
  sort?: keyof UserRow;
  order?: "asc" | "desc";
  page?: number;
  pageSize?: number;
};

export type DashboardData = {
  kpis: KpiMetric[];
  timeSeries: TimeSeriesPoint[];
  categories: CategoryBreakdown[];
  transactions: Transaction[];
};
