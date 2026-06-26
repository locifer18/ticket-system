"use client";

import {
  AlertTriangle,
  Archive,
  CheckCircle2,
  CircleDot,
  Clock,
  Loader,
  Ticket,
} from "lucide-react";
import { useMemo } from "react";

import { KpiCard } from "@/components/cards";
import { KpiGridSkeleton } from "@/components/skeletons";
import { computeTicketKpis } from "@/features/dashboard/lib/ticket-kpis";
import type { Ticket as TicketType } from "@/types/ticket";
import { formatResolutionTime } from "@/utils/format";

interface KpiSectionProps {
  tickets: TicketType[];
  isLoading: boolean;
}

export function KpiSection({ tickets, isLoading }: KpiSectionProps) {
  const kpis = useMemo(() => computeTicketKpis(tickets), [tickets]);

  if (isLoading) {
    return <KpiGridSkeleton count={7} />;
  }

  const items = [
    {
      title: "Total Tickets",
      value: kpis.total,
      icon: Ticket,
      description: "All tickets in the system",
    },
    {
      title: "Open",
      value: kpis.open,
      icon: CircleDot,
      description: "Awaiting assignment or triage",
    },
    {
      title: "In Progress",
      value: kpis.inProgress,
      icon: Loader,
      description: "Assigned and being worked on",
    },
    {
      title: "Resolved",
      value: kpis.resolved,
      icon: CheckCircle2,
      description: "Work completed",
    },
    {
      title: "Closed",
      value: kpis.closed,
      icon: Archive,
      description: "Archived / closed tickets",
    },
    {
      title: "High Priority",
      value: kpis.highPriority,
      icon: AlertTriangle,
      iconClassName: "bg-red-500/10 ring-red-500/20",
      description: "Requires urgent attention",
    },
    {
      title: "Avg Resolution",
      value:
        kpis.averageResolutionMinutes !== null
          ? formatResolutionTime(kpis.averageResolutionMinutes)
          : "—",
      icon: Clock,
      description: "Mean time to resolve",
    },
  ] as const;

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-7">
      {items.map((item, index) => (
        <KpiCard key={item.title} index={index} {...item} />
      ))}
    </div>
  );
}
