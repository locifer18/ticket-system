import type { ReactNode } from "react";

import { AppFooter } from "@/components/layout/app-footer";
import { AppHeader } from "@/components/layout/app-header";
import { cn } from "@/lib/utils";

interface AppShellProps {
  children: ReactNode;
  className?: string;
}

export function AppShell({ children, className }: AppShellProps) {
  return (
    <div className="relative flex min-h-screen flex-col">
      <div aria-hidden className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-background to-background" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] bg-[length:4rem_4rem] mask-[radial-gradient(ellipse_at_center,black,transparent_80%)] opacity-[0.15]" />
      </div>

      <AppHeader />

      <main
        className={cn(
          "mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:px-8",
          className,
        )}
      >
        {children}
      </main>

      <AppFooter />
    </div>
  );
}
