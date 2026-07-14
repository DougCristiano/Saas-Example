"use client";

import type { MockSession } from "@/lib/mock-session";
import { type ReactNode, createContext, useContext } from "react";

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
