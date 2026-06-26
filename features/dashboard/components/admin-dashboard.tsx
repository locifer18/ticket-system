"use client";

import { RefreshCw, UserPlus } from "lucide-react";

import { AnalyticsSection } from "@/features/dashboard/components/analytics-section";
import { ChartsSection } from "@/features/dashboard/components/charts-section";
import { KpiSection } from "@/features/dashboard/components/kpi-section";
import { TicketsTable } from "@/features/dashboard/components/tickets-table";
import { useTickets } from "@/hooks/use-tickets";

import { ErrorState } from "@/components/feedback";
import { StaggerSection } from "@/components/motion/stagger-section";
import { PageHeader } from "@/components/layout/page-header";
import { Button } from "@/components/ui/button";
import { ButtonLink } from "@/components/ui/button-link";

export function AdminDashboard() {
  const { tickets, isLoading, error } = useTickets();

  if (error && !isLoading) {
    return (
      <ErrorState
        title="Failed to load tickets"
        message={error}
        onRetry={() => window.location.reload()}
      />
    );
  }

  return (
    <div className="space-y-8">
      <StaggerSection delay={0}>
        <PageHeader
          title="Admin Dashboard"
          description="Monitor ticket volume, track resolution performance, and manage support requests in real time."
          action={
            <div className="flex flex-wrap gap-2">
              <ButtonLink href="/admin/raise" size="sm" className="gap-2">
                <UserPlus className="size-4" />
                Raise Ticket
              </ButtonLink>
              <Button
                variant="outline"
                size="sm"
                className="gap-2"
                onClick={() => window.location.reload()}
              >
                <RefreshCw className="size-4" />
                <span className="hidden sm:inline">Refresh</span>
              </Button>
            </div>
          }
        />
      </StaggerSection>

      <StaggerSection delay={0.05} aria-label="Key performance indicators">
        <KpiSection tickets={tickets} isLoading={isLoading} />
      </StaggerSection>

      <StaggerSection delay={0.1} aria-label="Charts" className="space-y-4">
        <h2 className="text-lg font-semibold tracking-tight">Insights</h2>
        <ChartsSection tickets={tickets} isLoading={isLoading} />
      </StaggerSection>

      <StaggerSection delay={0.15} aria-label="Tickets table">
        <TicketsTable tickets={tickets} isLoading={isLoading} />
      </StaggerSection>

      <StaggerSection delay={0.2} aria-label="Analytics">
        <AnalyticsSection tickets={tickets} isLoading={isLoading} />
      </StaggerSection>
    </div>
  );
}
