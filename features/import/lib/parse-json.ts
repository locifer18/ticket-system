import type { RawImportRow } from "@/types/import";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function toStringRecord(
  record: Record<string, unknown>,
): Record<string, string | undefined> {
  return Object.fromEntries(
    Object.entries(record).map(([key, value]) => [
      key,
      value === null || value === undefined ? undefined : String(value).trim(),
    ]),
  );
}

export function parseJson(content: string): RawImportRow[] {
  let parsed: unknown;

  try {
    parsed = JSON.parse(content);
  } catch {
    throw new Error("Invalid JSON — could not parse the file.");
  }

  let records: Record<string, unknown>[];

  if (Array.isArray(parsed)) {
    records = parsed.filter(isRecord);
  } else if (isRecord(parsed) && Array.isArray(parsed.tickets)) {
    records = parsed.tickets.filter(isRecord);
  } else if (isRecord(parsed) && Array.isArray(parsed.data)) {
    records = parsed.data.filter(isRecord);
  } else {
    throw new Error(
      "JSON must be an array of records or an object with a tickets/data array.",
    );
  }

  if (records.length === 0) {
    throw new Error("JSON file contains no ticket records.");
  }

  return records.map((record, index) => ({
    row: index + 1,
    data: toStringRecord(record),
  }));
}
