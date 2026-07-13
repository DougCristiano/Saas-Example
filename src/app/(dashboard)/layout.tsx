import type { Metadata } from "next";

import { SessionProvider } from "@/components/providers/session-provider";
import { CollapsibleSidebar } from "@/components/dashboard/collapsible-sidebar";
import { DashboardHeader } from "@/components/dashboard/dashboard-header";
import { mockSession } from "@/lib/mock-session";

export const metadata: Metadata = {
  title: "Dashboard",
};

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider session={mockSession}>
      <div className="flex min-h-screen">
        <CollapsibleSidebar />
        <div className="flex min-w-0 flex-1 flex-col">
          <DashboardHeader />
          <main className="flex-1 overflow-y-auto p-4 md:p-6">{children}</main>
        </div>
      </div>
    </SessionProvider>
  );
}
