"use client";

import { useMemo } from "react";
import {
  Cell,
  Legend,
  Pie,
  PieChart,
  Tooltip,
} from "recharts";

import { ChartCard } from "@/components/cards";
import { ChartContainer, ChartEmpty, ChartTooltip } from "@/components/charts";
import { getTicketsByStatusData } from "@/features/dashboard/lib/chart-data";
import type { Ticket } from "@/types/ticket";

interface TicketsByStatusChartProps {
  tickets: Ticket[];
}

export function TicketsByStatusChart({ tickets }: TicketsByStatusChartProps) {
  const data = useMemo(() => getTicketsByStatusData(tickets), [tickets]);
  const hasData = data.some((point) => point.value > 0);

  return (
    <ChartCard
      title="Tickets by Status"
      description="Distribution across Open, In Progress, and Resolved"
    >
      {!hasData ? (
        <ChartEmpty message="Submit tickets to see status distribution." />
      ) : (
        <ChartContainer>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={95}
              paddingAngle={3}
              dataKey="value"
              nameKey="name"
              strokeWidth={0}
            >
              {data.map((entry) => (
                <Cell key={entry.name} fill={entry.fill} />
              ))}
            </Pie>
            <Tooltip content={<ChartTooltip />} />
            <Legend
              verticalAlign="bottom"
              iconType="circle"
              formatter={(value) => (
                <span className="text-sm text-muted-foreground">{value}</span>
              )}
            />
          </PieChart>
        </ChartContainer>
      )}
    </ChartCard>
  );
}
