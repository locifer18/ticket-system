import type { TicketPriority } from "@/types/ticket";
import { cn } from "@/lib/utils";

import { Badge } from "@/components/ui/badge";

const priorityStyles: Record<TicketPriority, string> = {
  Low: "border-emerald-500/20 bg-emerald-500/10 text-emerald-400",
  Medium: "border-amber-500/20 bg-amber-500/10 text-amber-400",
  High: "border-red-500/20 bg-red-500/10 text-red-400",
};

interface PriorityBadgeProps {
  priority: TicketPriority;
  className?: string;
}

export function PriorityBadge({ priority, className }: PriorityBadgeProps) {
  return (
    <Badge
      variant="outline"
      className={cn(priorityStyles[priority], className)}
    >
      {priority}
    </Badge>
  );
}
