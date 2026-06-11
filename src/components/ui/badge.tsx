import { cn } from "@/lib/utils";

const statusClass: Record<string, string> = {
  SUCCESS: "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300",
  PAID: "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300",
  ACTIVE: "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300",
  PENDING: "animate-pulse bg-cyan-100 text-cyan-700 dark:bg-cyan-500/15 dark:text-cyan-300",
  FAILED: "bg-red-100 text-red-700 dark:bg-red-500/15 dark:text-red-300",
  SUSPENDED: "bg-red-100 text-red-700 dark:bg-red-500/15 dark:text-red-300",
  REFUNDED: "bg-slate-100 text-slate-700 dark:bg-slate-500/15 dark:text-slate-300",
  UNPAID: "bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300",
  CANCELLED: "bg-slate-100 text-slate-700 dark:bg-slate-500/15 dark:text-slate-300"
};

export function Badge({ className, children }: { className?: string; children: React.ReactNode }) {
  const key = String(children);
  return <span className={cn("inline-flex rounded-full px-2.5 py-1 text-xs font-semibold", statusClass[key] ?? "bg-muted text-muted-foreground", className)}>{children}</span>;
}
