"use client";

import { motion } from "framer-motion";

import { cn } from "@/lib/utils";

interface ImportProgressBarProps {
  percentage: number;
  isIndeterminate?: boolean;
  className?: string;
}

export function ImportProgressBar({
  percentage,
  isIndeterminate = false,
  className,
}: ImportProgressBarProps) {
  const clampedPercentage = Math.min(100, Math.max(0, percentage));

  return (
    <div className={cn("space-y-3", className)}>
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Progress
          </p>
          <motion.p
            key={isIndeterminate ? "indeterminate" : clampedPercentage}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="text-4xl font-bold tabular-nums tracking-tight text-foreground sm:text-5xl"
          >
            {isIndeterminate ? "..." : `${clampedPercentage}%`}
          </motion.p>
        </div>

        {!isIndeterminate ? (
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="flex size-14 items-center justify-center rounded-2xl bg-primary/10 ring-1 ring-primary/25 sm:size-16"
          >
            <span className="text-sm font-bold text-primary sm:text-base">
              {clampedPercentage}%
            </span>
          </motion.div>
        ) : null}
      </div>

      <div className="relative h-4 overflow-hidden rounded-full bg-muted/80 ring-1 ring-border/50 sm:h-5">
        {isIndeterminate ? (
          <motion.div
            className="absolute inset-y-0 w-1/3 rounded-full bg-gradient-to-r from-primary/40 via-primary to-primary/40"
            animate={{ x: ["-100%", "300%"] }}
            transition={{
              duration: 1.4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ) : (
          <motion.div
            className="relative h-full rounded-full bg-gradient-to-r from-primary via-primary to-emerald-500 shadow-sm shadow-primary/30"
            initial={{ width: 0 }}
            animate={{ width: `${clampedPercentage}%` }}
            transition={{ duration: 0.45, ease: "easeOut" }}
          >
            <div className="absolute inset-0 rounded-full bg-white/20" />
          </motion.div>
        )}
      </div>

      {!isIndeterminate ? (
        <div className="flex justify-between text-xs text-muted-foreground">
          <span>0%</span>
          <span className="font-medium text-foreground">{clampedPercentage}% complete</span>
          <span>100%</span>
        </div>
      ) : (
        <p className="text-center text-xs text-muted-foreground">
          Reading and preparing your file...
        </p>
      )}
    </div>
  );
}
