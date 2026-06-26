"use client";

import { useMemo } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { ChartCard } from "@/components/cards";
import { ChartContainer, ChartEmpty, ChartTooltip } from "@/components/charts";
import { CHART_GRID_COLOR } from "@/features/dashboard/lib/chart-colors";
import { getTicketsByPriorityData } from "@/features/dashboard/lib/chart-data";
import type { Ticket } from "@/types/ticket";

interface TicketsByPriorityChartProps {
  tickets: Ticket[];
}

export function TicketsByPriorityChart({ tickets }: TicketsByPriorityChartProps) {
  const data = useMemo(() => getTicketsByPriorityData(tickets), [tickets]);
  const hasData = data.some((point) => point.value > 0);

  return (
    <ChartCard
      title="Tickets by Priority"
      description="Volume breakdown by Low, Medium, and High priority"
    >
      {!hasData ? (
        <ChartEmpty message="Submit tickets to see priority breakdown." />
      ) : (
        <ChartContainer>
          <BarChart data={data} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke={CHART_GRID_COLOR}
              vertical={false}
            />
            <XAxis
              dataKey="name"
              tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              allowDecimals={false}
              tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip content={<ChartTooltip />} cursor={{ fill: "var(--muted)", opacity: 0.4 }} />
            <Bar dataKey="value" name="Tickets" radius={[6, 6, 0, 0]}>
              {data.map((entry) => (
                <Cell key={entry.name} fill={entry.fill} />
              ))}
            </Bar>
          </BarChart>
        </ChartContainer>
      )}
    </ChartCard>
  );
}
