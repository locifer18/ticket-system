/** Firestore WriteBatch limit — never exceed this per commit. */
export const IMPORT_CHUNK_SIZE = 500;

export const IMPORT_ACCEPTED_EXTENSIONS = [".csv", ".json"] as const;

export const IMPORT_ACCEPTED_MIME_TYPES = [
  "text/csv",
  "application/json",
  "text/plain",
] as const;

export const IMPORT_MAX_FILE_SIZE_BYTES = 100 * 1024 * 1024; // 100 MB
