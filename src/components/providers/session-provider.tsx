"use client";

import { createContext, useContext, type ReactNode } from "react";
import type { MockSession } from "@/lib/mock-session";

const SessionContext = createContext<MockSession | null>(null);

export function SessionProvider({
  session,
  children,
}: {
  session: MockSession;
  children: ReactNode;
}) {
  return <SessionContext.Provider value={session}>{children}</SessionContext.Provider>;
}

export function useSession() {
  const session = useContext(SessionContext);
  if (!session) {
    throw new Error("useSession deve ser usado dentro de um SessionProvider");
  }
  return session;
}
