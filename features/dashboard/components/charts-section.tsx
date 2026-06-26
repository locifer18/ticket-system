"use client";

import { ResolutionTrendChart } from "@/features/dashboard/components/charts/resolution-trend-chart";
import { TicketsByPriorityChart } from "@/features/dashboard/components/charts/tickets-by-priority-chart";
import { TicketsByStatusChart } from "@/features/dashboard/components/charts/tickets-by-status-chart";
import { TicketsCreatedChart } from "@/features/dashboard/components/charts/tickets-created-chart";
import type { Ticket } from "@/types/ticket";

import { ChartSkeleton } from "@/components/skeletons";

interface ChartsSectionProps {
  tickets: Ticket[];
  isLoading: boolean;
}

export function ChartsSection({ tickets, isLoading }: ChartsSectionProps) {
  if (isLoading) {
    return (
      <div className="grid gap-4 lg:grid-cols-2">
        <ChartSkeleton />
        <ChartSkeleton />
        <ChartSkeleton />
        <ChartSkeleton />
      </div>
    );
  }

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <TicketsByStatusChart tickets={tickets} />
      <TicketsByPriorityChart tickets={tickets} />
      <TicketsCreatedChart tickets={tickets} />
      <ResolutionTrendChart tickets={tickets} />
    </div>
  );
}
