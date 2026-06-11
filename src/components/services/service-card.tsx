import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export function ServiceCard({ title, category, href, icon: Icon }: { title: string; category: string; href: string; icon: LucideIcon }) {
  return (
    <Link href={href} className="block h-full min-w-0">
      <Card className="h-full min-w-0 border bg-card/95 shadow-sm transition hover:-translate-y-1 hover:border-primary hover:shadow-lg">
        <CardContent className="min-w-0 p-4 sm:p-5">
          <div className="mb-4 grid h-11 w-11 place-items-center rounded-xl bg-cyan-500/12 text-cyan-600 ring-1 ring-cyan-500/10 sm:h-12 sm:w-12">
            <Icon className="h-5 w-5" />
          </div>
          <p className="break-words font-bold leading-snug">{title}</p>
          <p className="mt-1 break-words text-sm leading-snug text-muted-foreground">{category}</p>
        </CardContent>
      </Card>
    </Link>
  );
}
