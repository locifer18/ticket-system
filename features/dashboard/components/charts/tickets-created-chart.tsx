"use client";

import { useMemo } from "react";
import {
  CartesianGrid,
  Line,
  LineChart,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { ChartCard } from "@/components/cards";
import { ChartContainer, ChartEmpty, ChartTooltip } from "@/components/charts";
import { CHART_GRID_COLOR } from "@/features/dashboard/lib/chart-colors";
import { getTicketsCreatedOverTime } from "@/features/dashboard/lib/chart-data";
import type { Ticket } from "@/types/ticket";

interface TicketsCreatedChartProps {
  tickets: Ticket[];
}

export function TicketsCreatedChart({ tickets }: TicketsCreatedChartProps) {
  const data = useMemo(() => getTicketsCreatedOverTime(tickets), [tickets]);
  const hasData = data.some((point) => point.count > 0);

  return (
    <ChartCard
      title="Tickets Created Over Time"
      description="Daily submission trend for the last 14 days"
    >
      {!hasData ? (
        <ChartEmpty message="No tickets created in the last 14 days." />
      ) : (
        <ChartContainer>
          <LineChart data={data} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke={CHART_GRID_COLOR}
              vertical={false}
            />
            <XAxis
              dataKey="date"
              tick={{ fill: "var(--muted-foreground)", fontSize: 11 }}
              axisLine={false}
              tickLine={false}
              interval="preserveStartEnd"
            />
            <YAxis
              allowDecimals={false}
              tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip content={<ChartTooltip />} />
            <Line
              type="monotone"
              dataKey="count"
              name="Tickets Created"
              stroke="hsl(217 91% 60%)"
              strokeWidth={2.5}
              dot={{ r: 3, fill: "hsl(217 91% 60%)", strokeWidth: 0 }}
              activeDot={{ r: 5 }}
            />
          </LineChart>
        </ChartContainer>
      )}
    </ChartCard>
  );
}
