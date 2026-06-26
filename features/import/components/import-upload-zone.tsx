"use client";

import { motion } from "framer-motion";
import {
  AlertCircle,
  CheckCircle2,
  FileJson,
  FileSpreadsheet,
  Upload,
} from "lucide-react";
import { useCallback, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { IMPORT_ACCEPTED_EXTENSIONS } from "@/features/import/constants";
import { cn } from "@/lib/utils";

interface ImportUploadZoneProps {
  onFileSelect: (file: File) => void;
  disabled?: boolean;
}

export function ImportUploadZone({
  onFileSelect,
  disabled = false,
}: ImportUploadZoneProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const handleFile = useCallback(
    (file: File | undefined) => {
      if (!file || disabled) return;
      setSelectedFile(file);
      onFileSelect(file);
    },
    [disabled, onFileSelect],
  );

  const onDragOver = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault();
      if (!disabled) setIsDragging(true);
    },
    [disabled],
  );

  const onDragLeave = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    setIsDragging(false);
  }, []);

  const onDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault();
      setIsDragging(false);
      if (disabled) return;
      handleFile(event.dataTransfer.files[0]);
    },
    [disabled, handleFile],
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
    >
      <Card className="glass-card overflow-hidden">
        <CardHeader>
          <CardTitle>Upload ticket data</CardTitle>
          <CardDescription>
            Import up to 50,000 tickets from CSV or JSON. Records are validated
            and written in batches of 500.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div
            role="button"
            tabIndex={disabled ? -1 : 0}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                inputRef.current?.click();
              }
            }}
            onDragOver={onDragOver}
            onDragLeave={onDragLeave}
            onDrop={onDrop}
            onClick={() => !disabled && inputRef.current?.click()}
            className={cn(
              "relative flex min-h-[220px] cursor-pointer flex-col items-center justify-center gap-4 rounded-xl border-2 border-dashed p-8 text-center transition-all duration-200 outline-none focus-visible:ring-2 focus-visible:ring-ring",
              isDragging
                ? "border-primary bg-primary/5 scale-[1.01]"
                : "border-border/60 hover:border-primary/40 hover:bg-muted/30",
              disabled && "pointer-events-none opacity-50",
            )}
          >
            <input
              ref={inputRef}
              type="file"
              accept=".csv,.json,text/csv,application/json"
              className="sr-only"
              disabled={disabled}
              onChange={(event) => handleFile(event.target.files?.[0])}
            />

            <div className="flex size-14 items-center justify-center rounded-2xl bg-primary/10 ring-1 ring-primary/20">
              <Upload className="size-6 text-primary" />
            </div>

            <div className="space-y-1">
              <p className="text-sm font-medium">
                Drag & drop your file here, or click to browse
              </p>
              <p className="text-xs text-muted-foreground">
                Accepted: {IMPORT_ACCEPTED_EXTENSIONS.join(", ")} · Max 100 MB
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <div className="inline-flex items-center gap-1.5 rounded-lg bg-muted/50 px-3 py-1.5 text-xs text-muted-foreground">
                <FileSpreadsheet className="size-3.5" />
                CSV
              </div>
              <div className="inline-flex items-center gap-1.5 rounded-lg bg-muted/50 px-3 py-1.5 text-xs text-muted-foreground">
                <FileJson className="size-3.5" />
                JSON
              </div>
            </div>

            <Button
              type="button"
              variant="secondary"
              size="sm"
              disabled={disabled}
              onClick={(event) => {
                event.stopPropagation();
                inputRef.current?.click();
              }}
            >
              Choose file
            </Button>
          </div>

          {selectedFile ? (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              className="mt-4 flex items-center gap-3 rounded-lg border bg-muted/30 px-4 py-3"
            >
              <CheckCircle2 className="size-4 shrink-0 text-emerald-500" />
              <div className="min-w-0 flex-1 text-left">
                <p className="truncate text-sm font-medium">{selectedFile.name}</p>
                <p className="text-xs text-muted-foreground">
                  {(selectedFile.size / 1024).toFixed(1)} KB
                </p>
              </div>
            </motion.div>
          ) : (
            <div className="mt-4 flex items-start gap-2 rounded-lg border border-dashed border-border/50 px-4 py-3 text-left">
              <AlertCircle className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
              <p className="text-xs text-muted-foreground">
                Required fields: fullName, email, department, title,
                description, priority (Low | Medium | High)
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}
