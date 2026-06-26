import type { ImportFileType, RawImportRow } from "@/types/import";
import { parseCsv } from "@/features/import/lib/parse-csv";
import { parseJson } from "@/features/import/lib/parse-json";

export async function parseImportFile(
  file: File,
  fileType: ImportFileType,
): Promise<RawImportRow[]> {
  const content = await file.text();

  if (!content.trim()) {
    throw new Error("File is empty.");
  }

  return fileType === "csv" ? parseCsv(content) : parseJson(content);
}
