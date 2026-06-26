import type {
  FailedImportRecord,
  RawImportRow,
  ValidatedImportRecord,
} from "@/types/import";
import { validateRecord } from "@/features/import/lib/validate-record";

export interface ProcessedChunkItem {
  row: number;
  record: ValidatedImportRecord;
}

export interface ProcessChunkResult {
  valid: ProcessedChunkItem[];
  failed: FailedImportRecord[];
}

/**
 * Validates a single chunk of raw rows before Firestore batch write.
 * Invalid rows are collected — they never block the rest of the chunk.
 */
export function processChunk(rows: RawImportRow[]): ProcessChunkResult {
  const valid: ProcessedChunkItem[] = [];
  const failed: ProcessChunkResult["failed"] = [];

  for (const row of rows) {
    const result = validateRecord(row);

    if (result.success) {
      valid.push({ row: row.row, record: result.data });
    } else {
      failed.push(result.failed);
    }
  }

  return { valid, failed };
}
