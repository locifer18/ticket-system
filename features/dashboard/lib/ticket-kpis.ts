import type { Ticket } from "@/types/ticket";

export interface TicketKpis {
  total: number;
  open: number;
  inProgress: number;
  resolved: number;
  closed: number;
  highPriority: number;
  averageResolutionMinutes: number | null;
}

export function computeTicketKpis(tickets: Ticket[]): TicketKpis {
  const open = tickets.filter((ticket) => ticket.status === "Open").length;
  const inProgress = tickets.filter(
    (ticket) => ticket.status === "In Progress",
  ).length;
  const resolved = tickets.filter(
    (ticket) => ticket.status === "Resolved",
  ).length;
  const closed = tickets.filter((ticket) => ticket.status === "Closed").length;
  const highPriority = tickets.filter(
    (ticket) => ticket.priority === "High",
  ).length;

  const resolvedWithTime = tickets.filter(
    (ticket) => ticket.resolutionTimeMinutes !== null,
  );

  const averageResolutionMinutes =
    resolvedWithTime.length > 0
      ? Math.round(
          resolvedWithTime.reduce(
            (sum, ticket) => sum + (ticket.resolutionTimeMinutes ?? 0),
            0,
          ) / resolvedWithTime.length,
        )
      : null;

  return {
    total: tickets.length,
    open,
    inProgress,
    resolved,
    closed,
    highPriority,
    averageResolutionMinutes,
  };
}
