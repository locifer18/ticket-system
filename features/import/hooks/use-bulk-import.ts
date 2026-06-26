"use client";

import { useCallback, useRef, useState } from "react";
import { toast } from "sonner";

import { IMPORT_CHUNK_SIZE } from "@/features/import/constants";
import { calculateProgress } from "@/features/import/lib/calculate-progress";
import {
  chunkArray,
  yieldToMain,
} from "@/features/import/lib/chunk-processor";
import { generateSummary } from "@/features/import/lib/generate-summary";
import { getFileType, validateImportFile } from "@/features/import/lib/file-utils";
import { parseImportFile } from "@/features/import/lib/parse-file";
import { processChunk } from "@/features/import/lib/process-chunk";
import { batchInsertTickets } from "@/services/import.service";
import type {
  FailedImportRecord,
  ImportProgress,
  ImportSummary,
} from "@/types/import";
import { INITIAL_IMPORT_PROGRESS } from "@/types/import";

function estimateRemainingSeconds(
  batchTimesMs: number[],
  remainingBatches: number,
): number | null {
  if (batchTimesMs.length === 0 || remainingBatches <= 0) return null;

  const averageMs =
    batchTimesMs.reduce((sum, time) => sum + time, 0) / batchTimesMs.length;

  return Math.ceil((averageMs * remainingBatches) / 1000);
}

export function useBulkImport() {
  const [progress, setProgress] = useState<ImportProgress>(
    INITIAL_IMPORT_PROGRESS,
  );
  const [summary, setSummary] = useState<ImportSummary | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isRunning, setIsRunning] = useState(false);
  const abortRef = useRef(false);

  const reset = useCallback(() => {
    abortRef.current = true;
    setProgress(INITIAL_IMPORT_PROGRESS);
    setSummary(null);
    setError(null);
    setIsRunning(false);
  }, []);

  const startImport = useCallback(async (file: File) => {
    abortRef.current = false;
    setIsRunning(true);
    setSummary(null);
    setError(null);

    const startedAt = performance.now();
    const batchTimesMs: number[] = [];
    const validationFailures: FailedImportRecord[] = [];
    const writeFailures: FailedImportRecord[] = [];

    let processedRecords = 0;
    let successfulRecords = 0;
    let failedValidationCount = 0;
    let failedWriteCount = 0;

    const updateProgress = (
      overrides: Partial<Parameters<typeof calculateProgress>[0]>,
    ) => {
      setProgress(
        calculateProgress({
          phase: "importing",
          message: "Processing...",
          totalRecords: 0,
          processedRecords,
          successfulRecords,
          failedValidationCount,
          failedWriteCount,
          currentBatch: 0,
          totalBatches: 0,
          estimatedSecondsRemaining: null,
          ...overrides,
        }),
      );
    };

    try {
      const fileValidationError = validateImportFile(file);
      if (fileValidationError) {
        throw new Error(fileValidationError);
      }

      const fileType = getFileType(file);
      if (!fileType) {
        throw new Error("Unsupported file type.");
      }

      updateProgress({
        phase: "parsing",
        message: "Parsing file...",
      });

      const rows = await parseImportFile(file, fileType);
      const totalRecords = rows.length;
      const chunks = chunkArray(rows, IMPORT_CHUNK_SIZE);
      const totalBatches = chunks.length;

      updateProgress({
        phase: "importing",
        message: "Processing records...",
        totalRecords,
        totalBatches,
        currentBatch: 0,
      });

      for (let batchIndex = 0; batchIndex < chunks.length; batchIndex++) {
        if (abortRef.current) break;

        const batchStart = performance.now();
        const chunk = chunks[batchIndex];
        const currentBatch = batchIndex + 1;
        const { valid, failed } = processChunk(chunk);

        validationFailures.push(...failed);
        failedValidationCount += failed.length;

        if (valid.length > 0) {
          try {
            await batchInsertTickets(valid.map((item) => item.record));
            successfulRecords += valid.length;
          } catch (batchError) {
            const message =
              batchError instanceof Error
                ? batchError.message
                : "Firestore batch write failed";

            for (const item of valid) {
              writeFailures.push({
                row: item.row,
                data: {
                  fullName: item.record.fullName,
                  email: item.record.email,
                  department: item.record.department,
                  title: item.record.title,
                  description: item.record.description,
                  priority: item.record.priority,
                },
                errors: [message],
              });
            }

            failedWriteCount += valid.length;
            toast.error(`Batch ${currentBatch} failed: ${message}`);
          }
        }

        processedRecords += chunk.length;
        batchTimesMs.push(performance.now() - batchStart);

        const remainingBatches = totalBatches - currentBatch;

        updateProgress({
          phase: "importing",
          message: "Processing...",
          totalRecords,
          processedRecords,
          successfulRecords,
          failedValidationCount,
          failedWriteCount,
          currentBatch,
          totalBatches,
          estimatedSecondsRemaining: estimateRemainingSeconds(
            batchTimesMs,
            remainingBatches,
          ),
        });

        await yieldToMain();
      }

      const totalTimeMs = performance.now() - startedAt;
      const importSummary = generateSummary({
        totalRecords,
        successfullyImported: successfulRecords,
        validationFailures,
        writeFailures,
        totalTimeMs,
        batchTimesMs,
      });

      setSummary(importSummary);
      setProgress(
        calculateProgress({
          phase: "complete",
          message: "Import complete",
          totalRecords,
          processedRecords,
          successfulRecords,
          failedValidationCount,
          failedWriteCount,
          currentBatch: totalBatches,
          totalBatches,
          estimatedSecondsRemaining: 0,
        }),
      );

      if (importSummary.failedRecords === 0) {
        toast.success(
          `Successfully imported ${importSummary.successfullyImported.toLocaleString()} tickets.`,
        );
      } else {
        toast.warning(
          `Import finished with ${importSummary.failedRecords.toLocaleString()} failed record(s).`,
        );
      }
    } catch (importError) {
      const message =
        importError instanceof Error
          ? importError.message
          : "An unexpected error occurred during import.";

      setError(message);
      setProgress((current) =>
        calculateProgress({
          phase: "error",
          message,
          totalRecords: current.totalRecords,
          processedRecords,
          successfulRecords,
          failedValidationCount,
          failedWriteCount,
          currentBatch: current.currentBatch,
          totalBatches: current.totalBatches,
        }),
      );
      toast.error(message);
    } finally {
      setIsRunning(false);
    }
  }, []);

  return {
    progress,
    summary,
    error,
    isRunning,
    startImport,
    reset,
  };
}
