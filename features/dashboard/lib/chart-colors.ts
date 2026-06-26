import type { TicketPriority, TicketStatus } from "@/types/ticket";

export const STATUS_CHART_COLORS: Record<TicketStatus, string> = {
  Open: "hsl(217 91% 60%)",
  "In Progress": "hsl(38 92% 50%)",
  Resolved: "hsl(142 71% 45%)",
  Closed: "hsl(240 4% 46%)",
};

export const PRIORITY_CHART_COLORS: Record<TicketPriority, string> = {
  Low: "hsl(142 71% 45%)",
  Medium: "hsl(38 92% 50%)",
  High: "hsl(0 84% 60%)",
};

export const CHART_AXIS_COLOR = "hsl(var(--muted-foreground))";
export const CHART_GRID_COLOR = "hsl(var(--border))";
