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

interface KpiCardProps {
  title: string;
  value: string | number;
  description?: string;
  icon: LucideIcon;
  iconClassName?: string;
  className?: string;
  index?: number;
}

export function KpiCard({
  title,
  value,
  description,
  icon: Icon,
  iconClassName,
  className,
  index = 0,
}: KpiCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        delay: index * 0.05,
        duration: 0.35,
        ease: "easeOut",
      }}
    >
      <Card
        className={cn(
          "glass-card group transition-all hover:border-primary/20 hover:shadow-lg hover:shadow-primary/5",
          className,
        )}
      >
        <CardHeader className="flex flex-row items-start justify-between gap-4 pb-2">
          <div className="space-y-1">
            <CardDescription>{title}</CardDescription>
            <CardTitle className="text-2xl font-bold tracking-tight tabular-nums">
              {value}
            </CardTitle>
          </div>
          <div
            className={cn(
              "flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 ring-1 ring-primary/20 transition-colors group-hover:bg-primary/15",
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
