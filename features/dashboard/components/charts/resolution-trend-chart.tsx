"use client";

import { useMemo } from "react";
import {
  Bar,
  CartesianGrid,
  ComposedChart,
  Legend,
  Line,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { ChartCard } from "@/components/cards";
import { ChartContainer, ChartEmpty, ChartTooltip } from "@/components/charts";
import { CHART_GRID_COLOR } from "@/features/dashboard/lib/chart-colors";
import { getResolutionTrendData } from "@/features/dashboard/lib/chart-data";
import type { Ticket } from "@/types/ticket";
import { formatResolutionTime } from "@/utils/format";

interface ResolutionTrendChartProps {
  tickets: Ticket[];
}

export function ResolutionTrendChart({ tickets }: ResolutionTrendChartProps) {
  const data = useMemo(() => getResolutionTrendData(tickets), [tickets]);
  const hasData = data.some(
    (point) => point.resolved > 0 || point.avgResolutionMinutes > 0,
  );

  return (
    <ChartCard
      title="Resolution Trend"
      description="Daily resolved count and average resolution time (last 14 days)"
    >
      {!hasData ? (
        <ChartEmpty message="Resolve tickets to see resolution trends." />
      ) : (
        <ChartContainer>
          <ComposedChart
            data={data}
            margin={{ top: 8, right: 12, left: -16, bottom: 0 }}
          >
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
              yAxisId="left"
              allowDecimals={false}
              tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              yAxisId="right"
              orientation="right"
              tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(value) => formatResolutionTime(Number(value))}
            />
            <Tooltip
              content={
                <ChartTooltip
                  valueFormatter={(value, name) =>
                    name === "Avg Resolution"
                      ? formatResolutionTime(value)
                      : String(value)
                  }
                />
              }
            />
            <Legend
              verticalAlign="bottom"
              formatter={(value) => (
                <span className="text-sm text-muted-foreground">{value}</span>
              )}
            />
            <Bar
              yAxisId="left"
              dataKey="resolved"
              name="Resolved"
              fill="hsl(142 71% 45%)"
              radius={[4, 4, 0, 0]}
              barSize={20}
            />
            <Line
              yAxisId="right"
              type="monotone"
              dataKey="avgResolutionMinutes"
              name="Avg Resolution"
              stroke="hsl(38 92% 50%)"
              strokeWidth={2.5}
              dot={{ r: 3, fill: "hsl(38 92% 50%)", strokeWidth: 0 }}
              activeDot={{ r: 5 }}
            />
          </ComposedChart>
        </ChartContainer>
      )}
    </ChartCard>
  );
}
