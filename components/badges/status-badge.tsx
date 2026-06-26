import type { TicketStatus } from "@/types/ticket";
import { cn } from "@/lib/utils";

import { Badge } from "@/components/ui/badge";

const statusStyles: Record<TicketStatus, string> = {
  Open: "border-blue-500/20 bg-blue-500/10 text-blue-400",
  "In Progress": "border-amber-500/20 bg-amber-500/10 text-amber-400",
  Resolved: "border-emerald-500/20 bg-emerald-500/10 text-emerald-400",
  Closed: "border-zinc-500/20 bg-zinc-500/10 text-zinc-400",
};

interface StatusBadgeProps {
  status: TicketStatus;
  className?: string;
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  return (
    <Badge variant="outline" className={cn(statusStyles[status], className)}>
      {status}
    </Badge>
  );
}
