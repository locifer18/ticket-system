import type { TicketPriority } from "@/types/ticket";

export type ImportFileType = "csv" | "json";

export type ImportPhase =
  | "idle"
  | "parsing"
  | "validating"
  | "importing"
  | "complete"
  | "error";

export interface RawImportRow {
  row: number;
  data: Record<string, string | undefined>;
}

export interface ValidatedImportRecord {
  fullName: string;
  email: string;
  department: string;
  title: string;
  description: string;
  priority: TicketPriority;
}

export interface FailedImportRecord {
  row: number;
  data: Record<string, string | undefined>;
  errors: string[];
}

export interface ImportProgress {
  phase: ImportPhase;
  message: string;
  totalRecords: number;
  processedRecords: number;
  remainingRecords: number;
  successfulRecords: number;
  failedValidationCount: number;
  failedWriteCount: number;
  currentBatch: number;
  totalBatches: number;
  percentage: number;
  estimatedSecondsRemaining: number | null;
}

export interface ImportSummary {
  totalRecords: number;
  successfullyImported: number;
  failedRecords: number;
  validationFailures: number;
  writeFailures: number;
  totalTimeMs: number;
  averageBatchTimeMs: number;
  failedItems: FailedImportRecord[];
}

export const INITIAL_IMPORT_PROGRESS: ImportProgress = {
  phase: "idle",
  message: "Ready to import",
  totalRecords: 0,
  processedRecords: 0,
  remainingRecords: 0,
  successfulRecords: 0,
  failedValidationCount: 0,
  failedWriteCount: 0,
  currentBatch: 0,
  totalBatches: 0,
  percentage: 0,
  estimatedSecondsRemaining: null,
};
