import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

import { Card } from "@/components/ui/card";

type GlassCardProps = ComponentProps<typeof Card>;

export function GlassCard({ className, ...props }: GlassCardProps) {
  return <Card className={cn("glass-card", className)} {...props} />;
}
