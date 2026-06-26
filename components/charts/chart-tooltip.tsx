"use client";

interface ChartTooltipPayload {
  name?: string;
  value?: number | string;
  color?: string;
  dataKey?: string;
}

interface ChartTooltipProps {
  active?: boolean;
  payload?: ChartTooltipPayload[];
  label?: string | number;
  valueFormatter?: (value: number, name: string) => string;
}

export function ChartTooltip({
  active,
  payload,
  label,
  valueFormatter,
}: ChartTooltipProps) {
  if (!active || !payload?.length) {
    return null;
  }

  return (
    <div className="rounded-lg border border-border/60 bg-popover px-3 py-2 text-sm shadow-lg ring-1 ring-foreground/10">
      {label ? (
        <p className="mb-1.5 font-medium text-foreground">{label}</p>
      ) : null}
      <div className="space-y-1">
        {payload.map((entry) => {
          const numericValue = Number(entry.value ?? 0);
          const displayValue = valueFormatter
            ? valueFormatter(numericValue, String(entry.name ?? entry.dataKey))
            : numericValue;

          return (
            <div
              key={`${entry.name}-${entry.dataKey}`}
              className="flex items-center gap-2 text-muted-foreground"
            >
              <span
                className="size-2.5 shrink-0 rounded-full"
                style={{ backgroundColor: entry.color }}
              />
              <span>{entry.name ?? entry.dataKey}</span>
              <span className="ml-auto font-medium text-foreground tabular-nums">
                {displayValue}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
