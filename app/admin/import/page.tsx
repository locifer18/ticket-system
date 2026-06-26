import type { Metadata } from "next";

import { AppShell } from "@/components/layout/app-shell";
import { BulkImportPage } from "@/features/import";

export const metadata: Metadata = {
  title: "Bulk Import",
  description: "Import tickets in bulk from CSV or JSON files.",
};

export default function AdminImportPage() {
  return (
    <AppShell>
      <BulkImportPage />
    </AppShell>
  );
}
