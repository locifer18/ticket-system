import type { ValidatedImportRecord } from "@/types/import";
import { IMPORT_CHUNK_SIZE } from "@/features/import/constants";

export function chunkArray<T>(items: T[], chunkSize: number): T[][] {
  const chunks: T[][] = [];

  for (let index = 0; index < items.length; index += chunkSize) {
    chunks.push(items.slice(index, index + chunkSize));
  }

  return chunks;
}

export function processChunks(
  records: ValidatedImportRecord[],
  chunkSize = IMPORT_CHUNK_SIZE,
): ValidatedImportRecord[][] {
  return chunkArray(records, chunkSize);
}

/** Yields to the main thread so the UI can repaint between batches. */
export function yieldToMain(): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, 0);
  });
}
