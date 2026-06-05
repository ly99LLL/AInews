import type { ReactNode } from "react";
import { Sidebar } from "./sidebar";
import { TopBar } from "./top-bar";

interface AppShellProps {
  children: ReactNode;
}

export function AppShell({ children }: AppShellProps) {
  return (
    <div className="min-h-screen bg-bg-base grid-bg">
      {/* Ambient background gradients */}
      <div className="fixed inset-0 pointer-events-none z-0 gradient-bg-subtle" />

      <Sidebar />

      <div className="pl-[240px] transition-all duration-300">
        <TopBar />
        <main className="relative z-10 p-6">{children}</main>
      </div>
    </div>
  );
}
