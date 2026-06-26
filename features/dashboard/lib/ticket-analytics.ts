import { isSameDay, startOfDay } from "date-fns";

import type { Ticket } from "@/types/ticket";

export interface TicketAnalytics {
  averageResolutionMinutes: number | null;
  fastestResolutionMinutes: number | null;
  slowestResolutionMinutes: number | null;
  ticketsCreatedToday: number;
  ticketsResolvedToday: number;
  openCount: number;
  closedCount: number;
  openVsClosedRatio: string;
  resolutionPercentage: number;
  highPriorityCount: number;
}

function isOpenTicket(ticket: Ticket): boolean {
  return ticket.status === "Open" || ticket.status === "In Progress";
}

function isClosedTicket(ticket: Ticket): boolean {
  return ticket.status === "Resolved" || ticket.status === "Closed";
}

export function computeTicketAnalytics(tickets: Ticket[]): TicketAnalytics {
  const today = startOfDay(new Date());

  const resolvedWithTime = tickets.filter(
    (ticket) => ticket.resolutionTimeMinutes !== null,
  );

  const resolutionTimes = resolvedWithTime.map(
    (ticket) => ticket.resolutionTimeMinutes as number,
  );

  const averageResolutionMinutes =
    resolutionTimes.length > 0
      ? Math.round(
          resolutionTimes.reduce((sum, minutes) => sum + minutes, 0) /
            resolutionTimes.length,
        )
      : null;

  const fastestResolutionMinutes =
    resolutionTimes.length > 0 ? Math.min(...resolutionTimes) : null;

  const slowestResolutionMinutes =
    resolutionTimes.length > 0 ? Math.max(...resolutionTimes) : null;

  const ticketsCreatedToday = tickets.filter((ticket) =>
    isSameDay(startOfDay(ticket.createdAt), today),
  ).length;

  const ticketsResolvedToday = tickets.filter(
    (ticket) =>
      ticket.resolvedAt &&
      isSameDay(startOfDay(ticket.resolvedAt), today),
  ).length;

  const openCount = tickets.filter(isOpenTicket).length;
  const closedCount = tickets.filter(isClosedTicket).length;

  const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));

  const openVsClosedRatio =
    openCount === 0 && closedCount === 0
      ? "0 : 0"
      : (() => {
          const divisor = gcd(openCount, closedCount) || 1;
          return `${openCount / divisor} : ${closedCount / divisor}`;
        })();

  const resolutionPercentage =
    tickets.length > 0
      ? Math.round((closedCount / tickets.length) * 100)
      : 0;

  const highPriorityCount = tickets.filter(
    (ticket) => ticket.priority === "High",
  ).length;

  return {
    averageResolutionMinutes,
    fastestResolutionMinutes,
    slowestResolutionMinutes,
    ticketsCreatedToday,
    ticketsResolvedToday,
    openCount,
    closedCount,
    openVsClosedRatio,
    resolutionPercentage,
    highPriorityCount,
  };
}
