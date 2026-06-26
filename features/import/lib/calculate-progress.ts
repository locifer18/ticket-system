import type { ImportProgress } from "@/types/import";

interface CalculateProgressInput {
  phase: ImportProgress["phase"];
  message: string;
  totalRecords: number;
  processedRecords: number;
  successfulRecords: number;
  failedValidationCount: number;
  failedWriteCount: number;
  currentBatch: number;
  totalBatches: number;
  estimatedSecondsRemaining?: number | null;
}

export function calculateProgress(
  input: CalculateProgressInput,
): ImportProgress {
  const remainingRecords = Math.max(
    0,
    input.totalRecords - input.processedRecords,
  );

  const percentage =
    input.totalRecords > 0
      ? Math.min(
          100,
          Math.round((input.processedRecords / input.totalRecords) * 100),
        )
      : 0;

  return {
    phase: input.phase,
    message: input.message,
    totalRecords: input.totalRecords,
    processedRecords: input.processedRecords,
    remainingRecords,
    successfulRecords: input.successfulRecords,
    failedValidationCount: input.failedValidationCount,
    failedWriteCount: input.failedWriteCount,
    currentBatch: input.currentBatch,
    totalBatches: input.totalBatches,
    percentage,
    estimatedSecondsRemaining: input.estimatedSecondsRemaining ?? null,
  };
}
