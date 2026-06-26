"use client";

import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

interface ImportStatCardProps {
  title: string;
  value: string | number;
  description?: string;
  icon: LucideIcon;
  iconClassName?: string;
  index?: number;
}

export function ImportStatCard({
  title,
  value,
  description,
  icon: Icon,
  iconClassName,
  index = 0,
}: ImportStatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.3 }}
    >
      <Card className="glass-card">
        <CardHeader className="flex flex-row items-start justify-between gap-3 pb-2">
          <div className="space-y-1">
            <CardDescription>{title}</CardDescription>
            <CardTitle className="text-xl font-bold tabular-nums tracking-tight">
              {typeof value === "number" ? value.toLocaleString() : value}
            </CardTitle>
          </div>
          <div
            className={cn(
              "flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 ring-1 ring-primary/20",
              iconClassName,
            )}
          >
            <Icon className="size-4 text-primary" />
          </div>
        </CardHeader>
        {description ? (
          <CardContent className="pt-0">
            <p className="text-xs text-muted-foreground">{description}</p>
          </CardContent>
        ) : null}
      </Card>
    </motion.div>
  );
}
