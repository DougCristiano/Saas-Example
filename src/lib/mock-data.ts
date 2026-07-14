import type {
  CategoryBreakdown,
  DashboardData,
  KpiMetric,
  PaginatedResult,
  PeriodOption,
  TimeSeriesPoint,
  Transaction,
  UserRow,
  UsersQueryParams,
} from "@/types/metrics";

/* Gerador de números pseudo-aleatórios com seed fixa
 * Garante que os dados mock são idênticos entre:
 * - Render no servidor (SSR)
 * - Recomputação no cliente (hydration)
 * Sem isso haveria mismatch de hidratação. Math.random() não funciona pois é não-determinístico.
 */
function mulberry32(seed: number) {
  return function random() {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const PERIOD_TO_DAYS: Record<PeriodOption, number> = {
  "7d": 7,
  "30d": 30,
  "90d": 90,
  custom: 30,
};

const CATEGORIES = ["Assinaturas", "Marketplace", "Serviços", "Parcerias", "Outros"];

const FIRST_NAMES = [
  "Ana",
  "Bruno",
  "Carla",
  "Diego",
  "Elisa",
  "Fábio",
  "Gabriela",
  "Hugo",
  "Isabela",
  "João",
  "Karina",
  "Lucas",
  "Mariana",
  "Nicolas",
  "Olívia",
  "Pedro",
];
const LAST_NAMES = [
  "Silva",
  "Souza",
  "Oliveira",
  "Santos",
  "Pereira",
  "Costa",
  "Almeida",
  "Ribeiro",
];

function toIsoDate(date: Date) {
  return date.toISOString().slice(0, 10);
}

function dayOffset(base: Date, offset: number) {
  const d = new Date(base);
  d.setUTCDate(d.getUTCDate() - offset);
  return d;
}

export function getTimeSeries(period: PeriodOption, referenceDate = new Date()): TimeSeriesPoint[] {
  const days = PERIOD_TO_DAYS[period];
  const rand = mulberry32(days * 7919);
  const points: TimeSeriesPoint[] = [];

  for (let i = days - 1; i >= 0; i -= 1) {
    const date = dayOffset(referenceDate, i);
    const trend = (days - i) / days;
    const revenue = Math.round(4000 + trend * 6000 + rand() * 1500);
    const users = Math.round(80 + trend * 220 + rand() * 60);
    points.push({ date: toIsoDate(date), revenue, users });
  }

  return points;
}

export function getKpis(period: PeriodOption): KpiMetric[] {
  const series = getTimeSeries(period);
  const half = Math.floor(series.length / 2);
  const currentRevenue = series.slice(half).reduce((sum, p) => sum + p.revenue, 0);
  const previousRevenue = series.slice(0, half).reduce((sum, p) => sum + p.revenue, 0);
  const currentUsers = series.slice(half).reduce((sum, p) => sum + p.users, 0);
  const previousUsers = series.slice(0, half).reduce((sum, p) => sum + p.users, 0);

  const rand = mulberry32(PERIOD_TO_DAYS[period] * 31);
  const conversion = 2.4 + rand() * 1.2;
  const previousConversion = 2.1 + rand() * 1.2;
  const churn = 1.8 + rand() * 0.9;
  const previousChurn = 2.2 + rand() * 0.9;

  const kpis: KpiMetric[] = [
    {
      id: "revenue",
      label: "Receita",
      value: currentRevenue,
      previousValue: previousRevenue,
      unit: "currency",
    },
    {
      id: "new-users",
      label: "Novos usuários",
      value: currentUsers,
      previousValue: previousUsers,
      unit: "number",
    },
    {
      id: "conversion-rate",
      label: "Taxa de conversão",
      value: Number(conversion.toFixed(1)),
      previousValue: Number(previousConversion.toFixed(1)),
      unit: "percentage",
    },
    {
      id: "churn",
      label: "Churn",
      value: Number(churn.toFixed(1)),
      previousValue: Number(previousChurn.toFixed(1)),
      unit: "percentage",
    },
  ];

  return kpis;
}

export function getCategoryBreakdown(period: PeriodOption): CategoryBreakdown[] {
  const rand = mulberry32(PERIOD_TO_DAYS[period] * 101);
  const raw = CATEGORIES.map((category) => ({ category, value: Math.round(500 + rand() * 4000) }));
  return raw.sort((a, b) => b.value - a.value);
}

/* Gera lista mock de transações para o período especificado
 * @param period - Período (7d, 30d, 90d, custom)
 * @param limit - Quantidade de transações a gerar (padrão: 8)
 * @returns Array de transações mock
 */
export function getTransactions(period: PeriodOption, limit = 8): Transaction[] {
  const rand = mulberry32(PERIOD_TO_DAYS[period] * 53);
  const statuses: Transaction["status"][] = [
    "completed",
    "completed",
    "completed",
    "pending",
    "failed",
  ];
  const referenceDate = new Date();

  return Array.from({ length: limit }, (_, i) => {
    /* Non-null assertions seguras:
     * Math.floor(rand() * array.length) sempre retorna índice válido [0, length-1]
     * TypeScript não consegue inferir isso, então usamos ! para confirmar
     */
    const first = FIRST_NAMES[Math.floor(rand() * FIRST_NAMES.length)]!;
    const last = LAST_NAMES[Math.floor(rand() * LAST_NAMES.length)]!;
    return {
      id: `txn-${period}-${i}`,
      userName: `${first} ${last}`,
      amount: Math.round(50 + rand() * 950),
      status: statuses[Math.floor(rand() * statuses.length)]!,
      date: toIsoDate(dayOffset(referenceDate, Math.floor(rand() * PERIOD_TO_DAYS[period]))),
    };
  });
}

export function getDashboardData(period: PeriodOption): DashboardData {
  return {
    kpis: getKpis(period),
    timeSeries: getTimeSeries(period),
    categories: getCategoryBreakdown(period),
    transactions: getTransactions(period),
  };
}

const TOTAL_MOCK_USERS = 137;

/* Constrói lista completa de usuários mock (137 no total)
 * Usado como base para paginação e filtros na tabela de usuários
 * Gera nomes, emails, planos e datas aleatórios mas determinísticos
 */
function buildAllUsers(): UserRow[] {
  const rand = mulberry32(424242);
  const plans: UserRow["plan"][] = ["free", "free", "pro", "pro", "enterprise"];
  const referenceDate = new Date();

  return Array.from({ length: TOTAL_MOCK_USERS }, (_, i) => {
    /* Non-null assertions seguras (veja explicação em getTransactions)
     * Distribuição de planos: 40% free, 40% pro, 20% enterprise
     */
    const first = FIRST_NAMES[Math.floor(rand() * FIRST_NAMES.length)]!;
    const last = LAST_NAMES[Math.floor(rand() * LAST_NAMES.length)]!;
    const name = `${first} ${last}`;
    return {
      id: `user-${i}`,
      name,
      email: `${first.toLowerCase()}.${last.toLowerCase()}${i}@example.com`,
      plan: plans[Math.floor(rand() * plans.length)]!,
      signupDate: toIsoDate(dayOffset(referenceDate, Math.floor(rand() * 400))),
      status: rand() > 0.15 ? "active" : "inactive",
      totalSpent: Math.round(rand() * 5000),
    };
  });
}

export function getUsers(params: UsersQueryParams): PaginatedResult<UserRow> {
  const { q = "", sort = "signupDate", order = "desc", page = 1, pageSize = 10 } = params;

  let users = buildAllUsers();

  if (q.trim()) {
    const query = q.trim().toLowerCase();
    users = users.filter(
      (u) => u.name.toLowerCase().includes(query) || u.email.toLowerCase().includes(query)
    );
  }

  users.sort((a, b) => {
    const aVal = a[sort];
    const bVal = b[sort];
    const comparison = aVal < bVal ? -1 : aVal > bVal ? 1 : 0;
    return order === "asc" ? comparison : -comparison;
  });

  const total = users.length;
  const start = (page - 1) * pageSize;
  const items = users.slice(start, start + pageSize);

  return { items, total, page, pageSize };
}
