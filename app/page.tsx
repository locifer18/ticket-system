import { AppShell } from "@/components/layout/app-shell";
import { LandingHero } from "@/features/home/landing-hero";

export default function HomePage() {
  return (
    <AppShell className="flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center py-12 sm:py-16">
      <LandingHero />
    </AppShell>
  );
}
