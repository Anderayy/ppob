import { DashboardShell } from "@/components/layout/dashboard-shell";
import { TransactionTable } from "@/components/transaction/transaction-table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { requireUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function TransactionsPage() {
  const user = await requireUser();
  const transactions = await prisma.transaction.findMany({ where: { userId: user.id }, orderBy: { createdAt: "desc" }, take: 50 });
  return <DashboardShell title="Riwayat Transaksi"><Card className="glass-card"><CardHeader><CardTitle>Semua transaksi</CardTitle></CardHeader><CardContent className="space-y-4"><div className="grid gap-3 md:grid-cols-4"><Input placeholder="Search" /><Input placeholder="Filter status" /><Input placeholder="Filter layanan" /><Input type="date" /></div><TransactionTable transactions={transactions} /><p className="text-sm text-muted-foreground">Pagination dummy: menampilkan 50 transaksi terbaru.</p></CardContent></Card></DashboardShell>;
}
