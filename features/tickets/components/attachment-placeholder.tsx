import { Paperclip } from "lucide-react";

export function AttachmentPlaceholder() {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border/60 bg-muted/10 px-6 py-8 text-center transition-colors hover:border-border hover:bg-muted/20">
      <div className="flex size-10 items-center justify-center rounded-full bg-muted/50">
        <Paperclip className="size-4 text-muted-foreground" />
      </div>
      <p className="mt-3 text-sm font-medium">Attachment (optional)</p>
      <p className="mt-1 max-w-xs text-xs text-muted-foreground">
        File upload support is not enabled in this demo. Describe your issue in
        the description field.
      </p>
    </div>
  );
}
