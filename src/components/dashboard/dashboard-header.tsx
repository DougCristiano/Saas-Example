import { MobileSidebar } from "@/components/dashboard/mobile-sidebar";
import { PeriodFilter } from "@/components/dashboard/period-filter";
import { ThemeToggle } from "@/components/dashboard/theme-toggle";
import { UserMenu } from "@/components/dashboard/user-menu";

export function DashboardHeader() {
  return (
    <header className="flex h-16 items-center justify-between border-b bg-card px-4 md:px-6">
      <div className="flex items-center gap-2">
        <MobileSidebar />
        <span className="text-lg font-semibold md:hidden">Analytics</span>
      </div>
      <div className="flex items-center gap-2">
        <PeriodFilter />
        <ThemeToggle />
        <UserMenu />
      </div>
    </header>
  );
}
