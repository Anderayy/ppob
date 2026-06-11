import Link from "next/link";
import { ArrowRight, Send, WalletCards } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { formatRupiah } from "@/lib/utils";

export function BalanceCard({ balance }: { balance: number }) {
  return (
    <Card className="overflow-hidden border bg-white shadow-sm dark:bg-slate-950">
      <CardContent className="relative p-5 sm:p-6">
        <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#0064d2] via-cyan-400 to-yellow-300" />
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="min-w-0">
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-600 ring-1 ring-cyan-500/15 dark:text-cyan-300">
              <WalletCards className="h-5 w-5" />
            </div>
            <p className="text-sm font-medium text-muted-foreground">Saldo utama</p>
            <p className="mt-2 break-words text-3xl font-black tracking-normal text-foreground sm:text-4xl lg:text-5xl">{formatRupiah(balance)}</p>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground">Siap dipakai untuk pulsa, PLN, PDAM, BPJS, e-wallet, dan voucher game.</p>
          </div>
          <div className="grid grid-cols-2 gap-2 sm:flex sm:shrink-0">
            <Button asChild className="bg-cyan-500 text-white hover:bg-cyan-600">
              <Link href="/dashboard/deposit">
                Deposit <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button variant="outline" disabled title="Fitur transfer belum tersedia">
              <Send className="h-4 w-4" />
              Transfer
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
