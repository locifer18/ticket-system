import type { FailedImportRecord, ImportSummary } from "@/types/import";

interface GenerateSummaryInput {
  totalRecords: number;
  successfullyImported: number;
  validationFailures: FailedImportRecord[];
  writeFailures: FailedImportRecord[];
  totalTimeMs: number;
  batchTimesMs: number[];
}

export function generateSummary(input: GenerateSummaryInput): ImportSummary {
  const failedItems = [
    ...input.validationFailures,
    ...input.writeFailures,
  ];

  const averageBatchTimeMs =
    input.batchTimesMs.length > 0
      ? Math.round(
          input.batchTimesMs.reduce((sum, time) => sum + time, 0) /
            input.batchTimesMs.length,
        )
      : 0;

  return {
    totalRecords: input.totalRecords,
    successfullyImported: input.successfullyImported,
    failedRecords: failedItems.length,
    validationFailures: input.validationFailures.length,
    writeFailures: input.writeFailures.length,
    totalTimeMs: input.totalTimeMs,
    averageBatchTimeMs,
    failedItems,
  };
}

export function downloadFailedRecords(
  failedItems: FailedImportRecord[],
  filename = "failed-import-records.json",
): void {
  const blob = new Blob([JSON.stringify(failedItems, null, 2)], {
    type: "application/json",
  });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  anchor.click();
  URL.revokeObjectURL(url);
}
