import Papa from "papaparse";

import type { RawImportRow } from "@/types/import";

const REQUIRED_HEADERS = [
  "fullName",
  "email",
  "department",
  "title",
  "description",
  "priority",
] as const;

function normalizeHeader(header: string): string {
  return header.trim().replace(/^\ufeff/, "");
}

export function parseCsv(content: string): RawImportRow[] {
  const result = Papa.parse<Record<string, string>>(content, {
    header: true,
    skipEmptyLines: "greedy",
    transformHeader: normalizeHeader,
  });

  if (result.errors.length > 0) {
    const firstError = result.errors[0];
    throw new Error(
      `Invalid CSV at row ${firstError.row ?? "?"}: ${firstError.message}`,
    );
  }

  const headers = result.meta.fields?.map(normalizeHeader) ?? [];
  const missingHeaders = REQUIRED_HEADERS.filter(
    (header) => !headers.includes(header),
  );

  if (missingHeaders.length > 0) {
    throw new Error(
      `CSV is missing required columns: ${missingHeaders.join(", ")}`,
    );
  }

  if (result.data.length === 0) {
    throw new Error("CSV file contains no data rows.");
  }

  return result.data.map((row, index) => ({
    row: index + 2, // row 1 is header
    data: Object.fromEntries(
      Object.entries(row).map(([key, value]) => [normalizeHeader(key), value]),
    ),
  }));
}
