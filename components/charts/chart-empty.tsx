import { BarChart3 } from "lucide-react";

interface ChartEmptyProps {
  message?: string;
}

export function ChartEmpty({
  message = "No data available for this chart yet.",
}: ChartEmptyProps) {
  return (
    <div className="flex h-[280px] flex-col items-center justify-center rounded-lg border border-dashed border-border/50 bg-muted/10 text-center">
      <BarChart3 className="mb-2 size-8 text-muted-foreground/40" />
      <p className="max-w-xs text-sm text-muted-foreground">{message}</p>
    </div>
  );
}
