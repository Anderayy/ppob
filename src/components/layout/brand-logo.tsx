import { ShoppingCart } from "lucide-react";
import { cn } from "@/lib/utils";

export function BrandLogo({ className, compact = false }: { className?: string; compact?: boolean }) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <div className="relative h-10 w-10 shrink-0 rounded-2xl bg-[#0064d2] text-white shadow-lg shadow-blue-500/20">
        <ShoppingCart className="absolute bottom-2 left-1.5 h-6 w-6" strokeWidth={2.6} />
        <span className="absolute right-1 top-1 h-4 w-4 rounded-[4px] bg-yellow-300 shadow-sm">
          <span className="absolute left-1 top-1 h-1 w-1 rounded-[1px] bg-[#0064d2]" />
          <span className="absolute bottom-1 left-1 right-1 h-[2px] rounded-full bg-[#0064d2]" />
        </span>
      </div>
      {!compact && (
        <div className="min-w-0 leading-none">
          <p className="truncate text-base font-black tracking-normal text-[#003b8f] dark:text-blue-300 sm:text-lg">Belanjapulsa.com</p>
          <p className="mt-1 text-[11px] font-bold uppercase tracking-[0.16em] text-slate-400 max-[420px]:hidden">PPOB Digital</p>
        </div>
      )}
    </div>
  );
}
