import type { Metadata } from "next";

import { FirebaseConfigAlert } from "@/components/firebase/firebase-config-alert";
import { AppShell } from "@/components/layout/app-shell";
import { TicketSubmissionForm } from "@/features/tickets";

export const metadata: Metadata = {
  title: "Submit Ticket",
  description: "Submit a new support ticket to our team.",
};

export default function SubmitPage() {
  return (
    <AppShell>
      <div className="mx-auto max-w-2xl space-y-6">
        <FirebaseConfigAlert />
        <TicketSubmissionForm />
      </div>
    </AppShell>
  );
}
