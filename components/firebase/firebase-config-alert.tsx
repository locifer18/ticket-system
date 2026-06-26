"use client";

import { AlertTriangle } from "lucide-react";
import { useEffect, useState } from "react";

import {
  getMissingFirebaseEnvKeys,
  type FirebaseEnvKey,
} from "@/firebase/env";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export function FirebaseConfigAlert() {
  const [missingKeys, setMissingKeys] = useState<FirebaseEnvKey[] | null>(null);

  useEffect(() => {
    setMissingKeys(getMissingFirebaseEnvKeys());
  }, []);

  // Defer render until client mount to avoid SSR/client env mismatches.
  if (missingKeys === null || missingKeys.length === 0) {
    return null;
  }

  return (
    <Card className="border-destructive/40 bg-destructive/5">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-destructive">
          <AlertTriangle className="size-4" />
          Firebase not configured
        </CardTitle>
        <CardDescription>
          Copy <code className="text-foreground">.env.example</code> to{" "}
          <code className="text-foreground">.env.local</code> and set your Firebase
          project credentials. Restart the dev server after changing env files.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground">Missing variables:</p>
        <ul className="mt-2 list-inside list-disc text-sm font-mono">
          {missingKeys.map((key) => (
            <li key={key}>{key}</li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
