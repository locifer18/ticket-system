"use client";

import { motion } from "framer-motion";
import { FileUp, ShieldCheck, Zap } from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

const pipelineSteps = [
  {
    icon: FileUp,
    title: "Parse",
    description: "Read CSV or JSON and normalize field names",
  },
  {
    icon: ShieldCheck,
    title: "Validate",
    description: "Zod schema checks every record before write",
  },
  {
    icon: Zap,
    title: "Batch Write",
    description: "500 records per Firestore WriteBatch commit",
  },
] as const;

export function ImportEmptyState() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.2, duration: 0.4 }}
      className="grid gap-4 md:grid-cols-3"
    >
      {pipelineSteps.map((step, index) => (
        <Card key={step.title} className="glass-card">
          <CardHeader className="pb-2">
            <div className="mb-2 flex size-9 items-center justify-center rounded-lg bg-primary/10 ring-1 ring-primary/20">
              <step.icon className="size-4 text-primary" />
            </div>
            <CardTitle className="text-sm">{step.title}</CardTitle>
            <CardDescription className="text-xs">{step.description}</CardDescription>
          </CardHeader>
        </Card>
      ))}
    </motion.div>
  );
}

export function ImportParsingSkeleton() {
  return (
    <Card className="glass-card">
      <CardHeader>
        <Skeleton className="h-5 w-40" />
        <Skeleton className="h-4 w-64" />
      </CardHeader>
      <CardContent className="space-y-3">
        <Skeleton className="h-3 w-full" />
        <Skeleton className="h-10 w-full rounded-lg" />
        <div className="grid gap-3 sm:grid-cols-3">
          <Skeleton className="h-16 rounded-lg" />
          <Skeleton className="h-16 rounded-lg" />
          <Skeleton className="h-16 rounded-lg" />
        </div>
      </CardContent>
    </Card>
  );
}
