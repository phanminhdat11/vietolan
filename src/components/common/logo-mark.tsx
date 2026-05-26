import { Sparkles } from "lucide-react";

import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "relative grid size-9 place-items-center rounded-[calc(var(--radius-lg)-6px)] border bg-gradient-to-br from-indigo-500/15 via-background to-emerald-500/15",
        className,
      )}
    >
      <Sparkles className="size-4 text-indigo-600 dark:text-indigo-300" />
      <div className="pointer-events-none absolute inset-0 rounded-[calc(var(--radius-lg)-6px)] ring-1 ring-black/5 dark:ring-white/10" />
    </div>
  );
}

