import { cn } from "@/lib/utils";

import { Skeleton } from "@/components/ui/skeleton";

interface KpiGridSkeletonProps {
  count?: number;
  className?: string;
}

export function KpiGridSkeleton({ count = 6, className }: KpiGridSkeletonProps) {
  return (
    <div
      className={cn(
        "grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6",
        className,
      )}
    >
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className="glass-card space-y-4 rounded-xl p-4"
        >
          <div className="flex items-start justify-between">
            <div className="space-y-2">
              <Skeleton className="h-3 w-20" />
              <Skeleton className="h-8 w-16" />
            </div>
            <Skeleton className="size-10 rounded-xl" />
          </div>
          <Skeleton className="h-3 w-24" />
        </div>
      ))}
    </div>
  );
}
