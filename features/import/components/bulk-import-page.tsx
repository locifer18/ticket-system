"use client";

import { motion } from "framer-motion";
import { AlertCircle, Loader2, Play } from "lucide-react";
import { useCallback, useState } from "react";

import { FirebaseConfigAlert } from "@/components/firebase/firebase-config-alert";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ImportEmptyState } from "@/features/import/components/import-empty-state";
import { ImportProgressCard } from "@/features/import/components/import-progress-card";
import { ImportSummaryCard } from "@/features/import/components/import-summary-card";
import { ImportUploadZone } from "@/features/import/components/import-upload-zone";
import { useBulkImport } from "@/features/import/hooks/use-bulk-import";
import { isFirebaseConfigured } from "@/firebase/env";

export function BulkImportPage() {
  const { progress, summary, error, isRunning, startImport, reset } =
    useBulkImport();
  const [pendingFile, setPendingFile] = useState<File | null>(null);

  const handleFileSelect = useCallback((file: File) => {
    setPendingFile(file);
  }, []);

  const handleStartImport = useCallback(() => {
    if (!pendingFile) return;
    void startImport(pendingFile);
  }, [pendingFile, startImport]);

  const handleReset = useCallback(() => {
    reset();
    setPendingFile(null);
  }, [reset]);

  const showUpload = progress.phase === "idle" || progress.phase === "error";
  const isComplete = progress.phase === "complete" && summary !== null;
  const firebaseReady = isFirebaseConfigured();

  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="space-y-2"
      >
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
          Bulk Ticket Import
        </h1>
        <p className="max-w-2xl text-sm text-muted-foreground sm:text-base">
          Upload CSV or JSON files with up to 50,000 tickets. Records are
          validated per batch and committed to Firestore in groups of 500.
        </p>
      </motion.div>

      <FirebaseConfigAlert />

      {error && progress.phase === "error" ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <Card className="border-destructive/40 bg-destructive/5">
            <CardHeader className="flex flex-row items-center gap-3 pb-2">
              <AlertCircle className="size-5 text-destructive" />
              <div>
                <CardTitle className="text-base text-destructive">
                  Import failed
                </CardTitle>
                <CardDescription className="text-destructive/80">
                  {error}
                </CardDescription>
              </div>
            </CardHeader>
            <CardContent>
              <Button type="button" variant="outline" size="sm" onClick={handleReset}>
                Try again
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      ) : null}

      {showUpload ? (
        <>
          <ImportUploadZone
            onFileSelect={handleFileSelect}
            disabled={isRunning || !firebaseReady}
          />

          {pendingFile ? (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-wrap items-center justify-between gap-4 rounded-xl border bg-muted/20 px-4 py-4"
            >
              <div>
                <p className="text-sm font-medium">Ready to import</p>
                <p className="text-xs text-muted-foreground">
                  {pendingFile.name} · {(pendingFile.size / 1024).toFixed(1)} KB
                </p>
              </div>
              <Button
                type="button"
                onClick={handleStartImport}
                disabled={!firebaseReady || isRunning}
              >
                {isRunning ? (
                  <Loader2 className="size-4 animate-spin" />
                ) : (
                  <Play className="size-4" />
                )}
                Start Import
              </Button>
            </motion.div>
          ) : (
            <ImportEmptyState />
          )}
        </>
      ) : null}

      <ImportProgressCard progress={progress} />

      {isComplete && summary ? (
        <ImportSummaryCard summary={summary} onReset={handleReset} />
      ) : null}
    </div>
  );
}
