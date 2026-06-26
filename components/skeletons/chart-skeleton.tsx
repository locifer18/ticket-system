import { cn } from "@/lib/utils";

import { Skeleton } from "@/components/ui/skeleton";

interface ChartSkeletonProps {
  className?: string;
  height?: number;
}

export function ChartSkeleton({ className, height = 240 }: ChartSkeletonProps) {
  return (
    <div
      className={cn("glass-card space-y-4 rounded-xl p-4", className)}
      style={{ minHeight: height }}
    >
      <div className="space-y-2">
        <Skeleton className="h-5 w-32" />
        <Skeleton className="h-3 w-48" />
      </div>
      <Skeleton className="w-full flex-1 rounded-lg" style={{ height: height - 60 }} />
    </div>
  );
}
