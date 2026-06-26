import {
  eachDayOfInterval,
  format,
  isSameDay,
  startOfDay,
  subDays,
} from "date-fns";

import {
  PRIORITY_CHART_COLORS,
  STATUS_CHART_COLORS,
} from "@/features/dashboard/lib/chart-colors";
import {
  TICKET_PRIORITIES,
  TICKET_STATUSES,
  type Ticket,
} from "@/types/ticket";

export interface NamedValuePoint {
  name: string;
  value: number;
  fill: string;
}

export interface TimeSeriesPoint {
  date: string;
  count: number;
}

export interface ResolutionTrendPoint {
  date: string;
  resolved: number;
  avgResolutionMinutes: number;
}

const DEFAULT_DAYS = 14;

export function getTicketsByStatusData(tickets: Ticket[]): NamedValuePoint[] {
  return TICKET_STATUSES.map((status) => ({
    name: status,
    value: tickets.filter((ticket) => ticket.status === status).length,
    fill: STATUS_CHART_COLORS[status],
  }));
}

export function getTicketsByPriorityData(tickets: Ticket[]): NamedValuePoint[] {
  return TICKET_PRIORITIES.map((priority) => ({
    name: priority,
    value: tickets.filter((ticket) => ticket.priority === priority).length,
    fill: PRIORITY_CHART_COLORS[priority],
  }));
}

export function getTicketsCreatedOverTime(
  tickets: Ticket[],
  days = DEFAULT_DAYS,
): TimeSeriesPoint[] {
  const end = startOfDay(new Date());
  const start = subDays(end, days - 1);

  return eachDayOfInterval({ start, end }).map((day) => ({
    date: format(day, "MMM d"),
    count: tickets.filter((ticket) =>
      isSameDay(startOfDay(ticket.createdAt), day),
    ).length,
  }));
}

export function getResolutionTrendData(
  tickets: Ticket[],
  days = DEFAULT_DAYS,
): ResolutionTrendPoint[] {
  const end = startOfDay(new Date());
  const start = subDays(end, days - 1);

  return eachDayOfInterval({ start, end }).map((day) => {
    const resolvedOnDay = tickets.filter(
      (ticket) =>
        ticket.resolvedAt &&
        isSameDay(startOfDay(ticket.resolvedAt), day),
    );

    const avgResolutionMinutes =
      resolvedOnDay.length > 0
        ? Math.round(
            resolvedOnDay.reduce(
              (sum, ticket) => sum + (ticket.resolutionTimeMinutes ?? 0),
              0,
            ) / resolvedOnDay.length,
          )
        : 0;

    return {
      date: format(day, "MMM d"),
      resolved: resolvedOnDay.length,
      avgResolutionMinutes,
    };
  });
}
