import type { Metadata } from "next";

import { FirebaseConfigAlert } from "@/components/firebase/firebase-config-alert";
import { AppShell } from "@/components/layout/app-shell";
import { AdminDashboard } from "@/features/dashboard";

export const metadata: Metadata = {
  title: "Admin Dashboard",
  description: "Monitor and manage support tickets in real time.",
};

export default function AdminPage() {
  return (
    <AppShell>
      <div className="mb-6">
        <FirebaseConfigAlert />
      </div>
      <AdminDashboard />
    </AppShell>
  );
}
