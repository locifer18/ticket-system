import type { ImportFileType } from "@/types/import";
import {
  IMPORT_ACCEPTED_EXTENSIONS,
  IMPORT_MAX_FILE_SIZE_BYTES,
} from "@/features/import/constants";

export function getFileType(file: File): ImportFileType | null {
  const extension = file.name.toLowerCase().match(/\.[^.]+$/)?.[0];

  if (extension === ".csv") return "csv";
  if (extension === ".json") return "json";
  return null;
}

export function validateImportFile(file: File): string | null {
  const fileType = getFileType(file);

  if (!fileType) {
    return `Unsupported file type. Accepted: ${IMPORT_ACCEPTED_EXTENSIONS.join(", ")}`;
  }

  if (file.size === 0) {
    return "The selected file is empty.";
  }

  if (file.size > IMPORT_MAX_FILE_SIZE_BYTES) {
    return "File is too large. Maximum size is 100 MB.";
  }

  return null;
}
