import type {
  FailedImportRecord,
  RawImportRow,
  ValidatedImportRecord,
} from "@/types/import";
import { importRecordSchema } from "@/features/import/schemas/import-record.schema";

export interface ValidationResult {
  valid: ValidatedImportRecord[];
  failed: FailedImportRecord[];
}

export function validateRecord(
  row: RawImportRow,
): { success: true; data: ValidatedImportRecord } | { success: false; failed: FailedImportRecord } {
  const result = importRecordSchema.safeParse({
    fullName: row.data.fullName,
    email: row.data.email,
    department: row.data.department,
    title: row.data.title,
    description: row.data.description,
    priority: row.data.priority,
  });

  if (result.success) {
    return { success: true, data: result.data };
  }

  const errors = result.error.issues.map((issue) => issue.message);

  return {
    success: false,
    failed: {
      row: row.row,
      data: row.data,
      errors,
    },
  };
}

export function validateAllRecords(rows: RawImportRow[]): ValidationResult {
  const valid: ValidatedImportRecord[] = [];
  const failed: FailedImportRecord[] = [];

  for (const row of rows) {
    const result = validateRecord(row);
    if (result.success) {
      valid.push(result.data);
    } else {
      failed.push(result.failed);
    }
  }

  return { valid, failed };
}
