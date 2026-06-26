"use client";

import { motion } from "framer-motion";
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  Download,
  FileWarning,
  RotateCcw,
  Timer,
  XCircle,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { formatDurationMs } from "@/features/import/lib/format-duration";
import { downloadFailedRecords } from "@/features/import/lib/generate-summary";
import type { ImportSummary } from "@/types/import";

import { ImportStatCard } from "./import-stat-card";

interface ImportSummaryCardProps {
  summary: ImportSummary;
  onReset: () => void;
}

export function ImportSummaryCard({ summary, onReset }: ImportSummaryCardProps) {
  const hasFailures = summary.failedRecords > 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className="space-y-6"
    >
      <Card
        className={
          hasFailures
            ? "glass-card border-amber-500/30"
            : "glass-card border-emerald-500/30"
        }
      >
        <CardHeader>
          <div className="flex items-center gap-3">
            {hasFailures ? (
              <div className="flex size-10 items-center justify-center rounded-xl bg-amber-500/10 ring-1 ring-amber-500/20">
                <AlertTriangle className="size-5 text-amber-500" />
              </div>
            ) : (
              <div className="flex size-10 items-center justify-center rounded-xl bg-emerald-500/10 ring-1 ring-emerald-500/20">
                <CheckCircle2 className="size-5 text-emerald-500" />
              </div>
            )}
            <div>
              <CardTitle className="text-lg">Import Complete</CardTitle>
              <CardDescription>
                {hasFailures
                  ? "Import finished with some validation or write errors."
                  : "All records were imported successfully."}
              </CardDescription>
            </div>
          </div>
        </CardHeader>
      </Card>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <ImportStatCard
          title="Total Records"
          value={summary.totalRecords}
          icon={FileWarning}
          index={0}
        />
        <ImportStatCard
          title="Successfully Imported"
          value={summary.successfullyImported}
          icon={CheckCircle2}
          iconClassName="bg-emerald-500/10 ring-emerald-500/20"
          index={1}
        />
        <ImportStatCard
          title="Failed Records"
          value={summary.failedRecords}
          icon={XCircle}
          iconClassName="bg-red-500/10 ring-red-500/20"
          index={2}
        />
        <ImportStatCard
          title="Total Time"
          value={formatDurationMs(summary.totalTimeMs)}
          description={`Avg batch: ${formatDurationMs(summary.averageBatchTimeMs)}`}
          icon={Timer}
          index={3}
        />
      </div>

      {hasFailures ? (
        <Card className="glass-card">
          <CardHeader>
            <CardTitle className="text-base">Validation Errors</CardTitle>
            <CardDescription>
              {summary.validationFailures} validation · {summary.writeFailures}{" "}
              write failures
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="max-h-64 space-y-2 overflow-y-auto rounded-lg border bg-muted/20 p-3">
              {summary.failedItems.slice(0, 50).map((item) => (
                <div
                  key={`${item.row}-${item.errors.join("-")}`}
                  className="flex items-start gap-3 rounded-md bg-background/60 px-3 py-2 text-sm"
                >
                  <span className="shrink-0 font-medium text-muted-foreground">
                    Row {item.row}
                  </span>
                  <span className="text-foreground">{item.errors.join(" · ")}</span>
                </div>
              ))}
              {summary.failedItems.length > 50 ? (
                <p className="px-3 py-2 text-xs text-muted-foreground">
                  Showing first 50 of {summary.failedItems.length} failed records.
                  Download the full list below.
                </p>
              ) : null}
            </div>
          </CardContent>
          <CardFooter className="flex flex-wrap gap-3">
            <Button
              type="button"
              variant="secondary"
              onClick={() => downloadFailedRecords(summary.failedItems)}
            >
              <Download className="size-4" />
              Download Failed Records (JSON)
            </Button>
            <Button type="button" variant="outline" onClick={onReset}>
              <RotateCcw className="size-4" />
              Import Another File
            </Button>
          </CardFooter>
        </Card>
      ) : (
        <div className="flex justify-end">
          <Button type="button" variant="outline" onClick={onReset}>
            <RotateCcw className="size-4" />
            Import Another File
          </Button>
        </div>
      )}

      <div className="flex items-center gap-2 text-xs text-muted-foreground">
        <Clock className="size-3.5" />
        Average processing time per batch:{" "}
        {formatDurationMs(summary.averageBatchTimeMs)}
      </div>
    </motion.div>
  );
}
