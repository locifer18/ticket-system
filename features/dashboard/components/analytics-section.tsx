"use client";

import { motion } from "framer-motion";
import {
  Activity,
  AlertTriangle,
  CalendarCheck,
  CalendarPlus,
  Clock,
  Gauge,
  Percent,
  Rabbit,
  Scale,
  Turtle,
} from "lucide-react";
import { useMemo } from "react";
import type { LucideIcon } from "lucide-react";

import { computeTicketAnalytics } from "@/features/dashboard/lib/ticket-analytics";
import type { Ticket } from "@/types/ticket";
import { formatResolutionTime } from "@/utils/format";

import { GlassCard } from "@/components/cards";
import { Skeleton } from "@/components/ui/skeleton";
import {
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface AnalyticsSectionProps {
  tickets: Ticket[];
  isLoading: boolean;
}

interface MetricItem {
  label: string;
  value: string;
  icon: LucideIcon;
  accent?: string;
}

function AnalyticsMetricCard({
  label,
  value,
  icon: Icon,
  accent,
  index,
}: MetricItem & { index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.04, duration: 0.3, ease: "easeOut" }}
      className="rounded-lg border border-border/50 bg-muted/10 px-4 py-3 transition-colors hover:border-border hover:bg-muted/20"
    >
      <div className="flex items-start justify-between gap-2">
        <p className="text-xs text-muted-foreground">{label}</p>
        <div
          className={cn(
            "flex size-7 shrink-0 items-center justify-center rounded-md bg-primary/10",
            accent,
          )}
        >
          <Icon className="size-3.5 text-primary" />
        </div>
      </div>
      <p className="mt-2 text-xl font-semibold tracking-tight tabular-nums">
        {value}
      </p>
    </motion.div>
  );
}

function AnalyticsSkeleton() {
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {Array.from({ length: 8 }).map((_, index) => (
        <div
          key={index}
          className="rounded-lg border border-border/50 bg-muted/10 px-4 py-3"
        >
          <Skeleton className="h-3 w-24" />
          <Skeleton className="mt-3 h-7 w-16" />
        </div>
      ))}
    </div>
  );
}

export function AnalyticsSection({ tickets, isLoading }: AnalyticsSectionProps) {
  const analytics = useMemo(() => computeTicketAnalytics(tickets), [tickets]);

  const metrics: MetricItem[] = [
    {
      label: "Average Resolution Time",
      value: formatResolutionTime(analytics.averageResolutionMinutes),
      icon: Clock,
    },
    {
      label: "Fastest Resolution",
      value: formatResolutionTime(analytics.fastestResolutionMinutes),
      icon: Rabbit,
      accent: "bg-emerald-500/10",
    },
    {
      label: "Slowest Resolution",
      value: formatResolutionTime(analytics.slowestResolutionMinutes),
      icon: Turtle,
      accent: "bg-amber-500/10",
    },
    {
      label: "Tickets Created Today",
      value: String(analytics.ticketsCreatedToday),
      icon: CalendarPlus,
    },
    {
      label: "Tickets Resolved Today",
      value: String(analytics.ticketsResolvedToday),
      icon: CalendarCheck,
      accent: "bg-emerald-500/10",
    },
    {
      label: "Open vs Closed Ratio",
      value: analytics.openVsClosedRatio,
      icon: Scale,
    },
    {
      label: "Resolution Percentage",
      value: `${analytics.resolutionPercentage}%`,
      icon: Percent,
    },
    {
      label: "High Priority Count",
      value: String(analytics.highPriorityCount),
      icon: AlertTriangle,
      accent: "bg-red-500/10",
    },
  ];

  return (
    <GlassCard>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Activity className="size-4 text-primary" />
          Analytics Overview
        </CardTitle>
        <CardDescription>
          Resolution performance and daily ticket activity metrics.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <AnalyticsSkeleton />
        ) : (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {metrics.map((metric, index) => (
              <AnalyticsMetricCard key={metric.label} index={index} {...metric} />
            ))}
          </div>
        )}

        {!isLoading && tickets.length > 0 ? (
          <div className="mt-4 flex flex-wrap items-center gap-4 rounded-lg border border-border/40 bg-muted/10 px-4 py-3 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <Gauge className="size-4" />
              {analytics.openCount} active · {analytics.closedCount} resolved/closed
            </span>
            <span>
              {analytics.resolutionPercentage}% of tickets are resolved or closed
            </span>
          </div>
        ) : null}
      </CardContent>
    </GlassCard>
  );
}
