"use client";

import type { ElementType } from "react";
import { AlertTriangle, ArrowDown, Minus } from "lucide-react";

import { cn } from "@/lib/utils";
import { TICKET_PRIORITIES, type TicketPriority } from "@/types/ticket";

const priorityConfig: Record<
  TicketPriority,
  { icon: ElementType; className: string; activeClassName: string }
> = {
  Low: {
    icon: ArrowDown,
    className: "border-border hover:border-emerald-500/40 hover:bg-emerald-500/5",
    activeClassName:
      "border-emerald-500/50 bg-emerald-500/10 text-emerald-400 ring-1 ring-emerald-500/20",
  },
  Medium: {
    icon: Minus,
    className: "border-border hover:border-amber-500/40 hover:bg-amber-500/5",
    activeClassName:
      "border-amber-500/50 bg-amber-500/10 text-amber-400 ring-1 ring-amber-500/20",
  },
  High: {
    icon: AlertTriangle,
    className: "border-border hover:border-red-500/40 hover:bg-red-500/5",
    activeClassName:
      "border-red-500/50 bg-red-500/10 text-red-400 ring-1 ring-red-500/20",
  },
};

interface PrioritySelectorProps {
  value: TicketPriority;
  onChange: (value: TicketPriority) => void;
  disabled?: boolean;
}

export function PrioritySelector({
  value,
  onChange,
  disabled,
}: PrioritySelectorProps) {
  return (
    <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
      {TICKET_PRIORITIES.map((priority) => {
        const config = priorityConfig[priority];
        const Icon = config.icon;
        const isActive = value === priority;

        return (
          <button
            key={priority}
            type="button"
            disabled={disabled}
            onClick={() => onChange(priority)}
            className={cn(
              "flex items-center justify-center gap-2 rounded-lg border px-3 py-2.5 text-sm font-medium transition-all",
              isActive ? config.activeClassName : config.className,
              disabled && "cursor-not-allowed opacity-50",
            )}
          >
            <Icon className="size-4" />
            {priority}
          </button>
        );
      })}
    </div>
  );
}
