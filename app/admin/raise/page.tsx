import type { Metadata } from "next";

import { FirebaseConfigAlert } from "@/components/firebase/firebase-config-alert";
import { AppShell } from "@/components/layout/app-shell";
import { AdminTicketForm } from "@/features/tickets/components/admin-ticket-form";

export const metadata: Metadata = {
  title: "Raise Ticket",
  description: "Create and assign a support ticket.",
};

export default function AdminRaisePage() {
  return (
    <AppShell>
      <div className="mx-auto max-w-2xl space-y-6">
        <FirebaseConfigAlert />
        <AdminTicketForm />
      </div>
    </AppShell>
  );
}
