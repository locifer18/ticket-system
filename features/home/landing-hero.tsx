"use client";

import { motion } from "framer-motion";
import { ArrowRight, LayoutDashboard, TicketPlus } from "lucide-react";

import { ButtonLink } from "@/components/ui/button-link";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: index * 0.08, duration: 0.45, ease: "easeOut" as const },
  }),
};

export function LandingHero() {
  return (
    <>
      <div className="mx-auto max-w-3xl text-center">
        <motion.p
          custom={0}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="mb-4 text-sm font-medium tracking-widest text-primary uppercase"
        >
          Enterprise Support Platform
        </motion.p>

        <motion.h1
          custom={1}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="text-4xl font-bold tracking-tight text-balance sm:text-5xl lg:text-6xl"
        >
          Manage support tickets with clarity and speed
        </motion.h1>

        <motion.p
          custom={2}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="mx-auto mt-4 max-w-2xl text-lg text-pretty text-muted-foreground"
        >
          Submit issues in seconds or monitor resolution metrics from a
          real-time admin dashboard.
        </motion.p>

        <motion.div
          custom={3}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <ButtonLink href="/submit" size="lg" className="w-full gap-2 sm:w-auto">
            <TicketPlus className="size-4" />
            Submit a Ticket
          </ButtonLink>
          <ButtonLink
            href="/admin"
            variant="outline"
            size="lg"
            className="w-full gap-2 sm:w-auto"
          >
            <LayoutDashboard className="size-4" />
            Admin Dashboard
            <ArrowRight className="size-4" />
          </ButtonLink>
        </motion.div>
      </div>

      <motion.div
        custom={4}
        initial="hidden"
        animate="visible"
        variants={fadeUp}
        className="mt-16 grid w-full max-w-4xl gap-4 sm:grid-cols-2"
      >
        <Card className="glass-card group transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/25 hover:shadow-lg hover:shadow-primary/5">
          <CardHeader>
            <CardTitle>Ticket Submission</CardTitle>
            <CardDescription>
              Clean, validated form with priority routing and instant
              confirmation.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ButtonLink
              href="/submit"
              variant="ghost"
              className="gap-2 px-0 transition-transform group-hover:translate-x-0.5"
            >
              Get started
              <ArrowRight className="size-4" />
            </ButtonLink>
          </CardContent>
        </Card>

        <Card className="glass-card group transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/25 hover:shadow-lg hover:shadow-primary/5">
          <CardHeader>
            <CardTitle>Admin Dashboard</CardTitle>
            <CardDescription>
              KPIs, charts, filtering, and live ticket management in one view.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ButtonLink
              href="/admin"
              variant="ghost"
              className="gap-2 px-0 transition-transform group-hover:translate-x-0.5"
            >
              Open dashboard
              <ArrowRight className="size-4" />
            </ButtonLink>
          </CardContent>
        </Card>
      </motion.div>
    </>
  );
}
