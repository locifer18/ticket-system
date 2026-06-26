"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, TicketPlus, Upload, UserPlus } from "lucide-react";

import { cn } from "@/lib/utils";

interface AppHeaderProps {
  className?: string;
}

const navItems = [
  { href: "/submit", label: "Submit Ticket", shortLabel: "Submit", icon: TicketPlus },
  {
    href: "/admin",
    label: "Dashboard",
    shortLabel: "Dashboard",
    icon: LayoutDashboard,
  },
  {
    href: "/admin/raise",
    label: "Raise Ticket",
    shortLabel: "Raise",
    icon: UserPlus,
  },
  {
    href: "/admin/import",
    label: "Bulk Import",
    shortLabel: "Import",
    icon: Upload,
  },
] as const;

export function AppHeader({ className }: AppHeaderProps) {
  const pathname = usePathname();

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/60",
        className,
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="group flex items-center gap-2.5 rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-ring">
          <div className="flex size-9 items-center justify-center rounded-lg bg-primary/10 ring-1 ring-primary/20 transition-all duration-200 group-hover:scale-105 group-hover:bg-primary/15">
            <TicketPlus className="size-4 text-primary" />
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-semibold tracking-tight">TicketFlow</span>
            <span className="hidden text-[11px] text-muted-foreground sm:block">
              Support Management
            </span>
          </div>
        </Link>

        <nav className="flex items-center gap-1">
          {navItems.map(({ href, label, shortLabel, icon: Icon }) => {
            const isActive =
              href === "/admin"
                ? pathname === "/admin"
                : pathname === href || pathname.startsWith(`${href}/`);

            return (
              <Link
                key={href}
                href={href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm transition-all duration-200 outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  isActive
                    ? "bg-primary/10 font-medium text-foreground ring-1 ring-primary/20"
                    : "text-muted-foreground hover:bg-accent hover:text-foreground",
                )}
              >
                <Icon className="size-4" />
                <span className="hidden sm:inline">{label}</span>
                <span className="sm:hidden">{shortLabel}</span>
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
