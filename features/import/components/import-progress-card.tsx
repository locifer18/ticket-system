"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Clock, Layers, Loader2 } from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ImportProgressBar } from "@/features/import/components/import-progress-bar";
import { formatEstimatedTime } from "@/features/import/lib/format-duration";
import type { ImportProgress } from "@/types/import";
import { cn } from "@/lib/utils";

interface ImportProgressCardProps {
  progress: ImportProgress;
}

export function ImportProgressCard({ progress }: ImportProgressCardProps) {
  const isActive =
    progress.phase === "parsing" || progress.phase === "importing";
  const isParsing = progress.phase === "parsing";
  const failedTotal =
    progress.failedValidationCount + progress.failedWriteCount;

  return (
    <AnimatePresence>
      {isActive ? (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.35 }}
        >
          <Card className="glass-card overflow-hidden border-primary/25">
            <div className="h-1 w-full bg-muted">
              <motion.div
                className="h-full bg-gradient-to-r from-primary to-emerald-500"
                initial={{ width: "0%" }}
                animate={{
                  width: isParsing ? "35%" : `${progress.percentage}%`,
                }}
                transition={{ duration: 0.4, ease: "easeOut" }}
              />
            </div>

            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <Loader2 className="size-4 animate-spin text-primary" />
                <CardTitle>{progress.message}</CardTitle>
              </div>
              <CardDescription>
                {isParsing ? (
                  "Parsing file before batch import starts"
                ) : (
                  <>
                    Batch {progress.currentBatch} of {progress.totalBatches} ·{" "}
                    <span className="font-medium text-foreground">
                      {progress.processedRecords.toLocaleString()} /{" "}
                      {progress.totalRecords.toLocaleString()}
                    </span>{" "}
                    records
                  </>
                )}
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-6">
              <ImportProgressBar
                percentage={progress.percentage}
                isIndeterminate={isParsing}
              />

              {!isParsing ? (
                <div className="rounded-xl border bg-muted/20 px-4 py-3 text-center">
                  <p className="text-xs uppercase tracking-wider text-muted-foreground">
                    Records processed
                  </p>
                  <p className="mt-1 text-2xl font-bold tabular-nums">
                    {progress.processedRecords.toLocaleString()}
                    <span className="text-base font-normal text-muted-foreground">
                      {" "}
                      / {progress.totalRecords.toLocaleString()}
                    </span>
                  </p>
                </div>
              ) : null}

              <div className="grid gap-3 sm:grid-cols-3">
                <div className="flex items-center gap-2 rounded-lg bg-muted/40 px-3 py-2.5">
                  <Layers className="size-4 text-muted-foreground" />
                  <div>
                    <p className="text-xs text-muted-foreground">Remaining</p>
                    <p className="text-sm font-semibold tabular-nums">
                      {progress.remainingRecords.toLocaleString()}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 rounded-lg bg-emerald-500/10 px-3 py-2.5">
                  <div
                    className={cn(
                      "size-2 rounded-full bg-emerald-500",
                      isActive && "animate-pulse",
                    )}
                  />
                  <div>
                    <p className="text-xs text-muted-foreground">Success</p>
                    <p className="text-sm font-semibold tabular-nums text-emerald-600 dark:text-emerald-400">
                      {progress.successfulRecords.toLocaleString()}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 rounded-lg bg-red-500/10 px-3 py-2.5">
                  <div className="size-2 rounded-full bg-red-500" />
                  <div>
                    <p className="text-xs text-muted-foreground">Failed</p>
                    <p className="text-sm font-semibold tabular-nums text-red-600 dark:text-red-400">
                      {failedTotal.toLocaleString()}
                    </p>
                  </div>
                </div>
              </div>

              {!isParsing ? (
                <div className="flex items-center justify-between gap-2 rounded-lg border border-dashed px-3 py-2 text-xs text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Clock className="size-3.5" />
                    Est. completion:{" "}
                    <span className="font-medium text-foreground">
                      {formatEstimatedTime(progress.estimatedSecondsRemaining)}
                    </span>
                  </div>
                  <span className="font-medium tabular-nums text-primary">
                    {progress.percentage}%
                  </span>
                </div>
              ) : null}
            </CardContent>
          </Card>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
