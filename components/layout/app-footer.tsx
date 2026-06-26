export function AppFooter() {
  return (
    <footer className="mt-auto border-t border-border/40 bg-background/50 py-6 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 text-center text-xs text-muted-foreground sm:flex-row sm:px-6 sm:text-left lg:px-8">
        <p className="font-medium tracking-tight text-foreground/80">TicketFlow</p>
        <p>Enterprise support ticket management · Built with Next.js & Firebase</p>
      </div>
    </footer>
  );
}
