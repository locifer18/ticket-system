"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";

interface StaggerSectionProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  "aria-label"?: string;
}

export function StaggerSection({
  children,
  className,
  delay = 0,
  "aria-label": ariaLabel,
}: StaggerSectionProps) {
  return (
    <motion.section
      aria-label={ariaLabel}
      className={className}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay, ease: "easeOut" }}
    >
      {children}
    </motion.section>
  );
}
