import { AdminChart } from "@/components/charts/admin-chart";
import Link from "next/link";
import { BalanceCard } from "@/components/dashboard/balance-card";
import { StatCard } from "@/components/dashboard/stat-card";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { ServiceCard } from "@/components/services/service-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TransactionTable } from "@/components/transaction/transaction-table";
import { BadgeCheck, BellRing, Bolt, Clock3, CreditCard, Gamepad2, Gift, Phone, Search, ShieldCheck, Sparkles, TrendingUp, WalletCards, Zap } from "lucide-react";
import { requireUser } from "@/lib/auth";
import { serviceLinks } from "@/lib/catalog";
import { prisma } from "@/lib/prisma";
import { formatRupiah } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const sessionUser = await requireUser();
  const [user, transactions, counts] = await Promise.all([
    prisma.user.findUniqueOrThrow({ where: { id: sessionUser.id } }),
    prisma.transaction.findMany({ where: { userId: sessionUser.id }, orderBy: { createdAt: "desc" }, take: 6 }),
    prisma.transaction.groupBy({ by: ["status"], where: { userId: sessionUser.id }, _count: true })
  ]);
  const success = counts.find((item) => item.status === "SUCCESS")?._count ?? 0;
  const pending = counts.find((item) => item.status === "PENDING")?._count ?? 0;
  return (
    <DashboardShell title={`Halo, ${user.name ?? "Pengguna"}`}>
      <div className="grid gap-6">
        <Card className="overflow-hidden rounded-[32px] border-0 bg-[#0064d2] shadow-[0_22px_70px_rgba(0,100,210,.18)]">
          <CardContent className="relative p-0">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_20%,rgba(255,203,5,.28),transparent_24%),radial-gradient(circle_at_82%_24%,rgba(34,211,238,.22),transparent_28%)]" />
            <div className="relative grid gap-6 p-5 text-white sm:p-8 lg:grid-cols-[1fr_360px]">
              <div className="max-w-2xl">
                <p className="inline-flex items-center gap-2 rounded-full bg-white/16 px-3 py-1 text-sm font-black">
                  <Sparkles className="h-4 w-4 text-yellow-300" />
                  Dashboard transaksi aktif
                </p>
                <h2 className="mt-5 text-3xl font-black tracking-normal sm:text-5xl">Mau transaksi apa hari ini?</h2>
                <p className="mt-3 max-w-xl leading-7 text-white/84">Cari produk PPOB, isi nomor pelanggan, bayar dengan saldo, lalu simpan invoice otomatis.</p>
                <div className="mt-6 grid gap-3 sm:grid-cols-[1fr_auto]">
                  <Link href="/dashboard/services" className="flex min-w-0 items-center gap-3 rounded-2xl bg-white p-4 text-slate-900 shadow-lg transition hover:-translate-y-0.5">
                    <Search className="h-5 w-5 text-slate-400" />
                    <span className="min-w-0 truncate font-semibold text-slate-500">Cari pulsa, PLN, e-wallet, voucher game...</span>
                  </Link>
                  <Link href="/dashboard/services" className="rounded-2xl bg-yellow-300 px-5 py-4 text-center font-black text-slate-950 transition hover:bg-yellow-200">Mulai bayar</Link>
                </div>
              </div>
              <div className="rounded-[28px] bg-white/16 p-5 backdrop-blur">
                <p className="text-sm font-bold text-white/76">Ringkasan bulan ini</p>
                <div className="mt-4 grid grid-cols-2 gap-3">
                  <MiniMetric label="Sukses" value={`${success}`} />
                  <MiniMetric label="Pending" value={`${pending}`} />
                  <MiniMetric label="Total" value={`${transactions.length}`} />
                  <MiniMetric label="Saldo" value={formatRupiah(user.balance)} small />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <BalanceCard balance={Number(user.balance)} />

        <div className="grid gap-4 md:grid-cols-4">
          <StatCard title="Total transaksi" value={transactions.length} />
          <StatCard title="Transaksi sukses" value={success} tone="emerald" />
          <StatCard title="Transaksi pending" value={pending} tone="amber" />
          <StatCard title="Pengeluaran bulan ini" value={transactions.reduce((sum, trx) => sum + Number(trx.totalAmount), 0)} tone="slate" />
        </div>

        <section className="grid gap-4 xl:grid-cols-[1fr_360px]">
          <Card className="border bg-white shadow-sm dark:bg-slate-950">
            <CardHeader className="flex-row items-center justify-between gap-4">
              <div>
                <CardTitle>Produk paling dicari</CardTitle>
                <p className="mt-1 text-sm text-muted-foreground">Tampilan dibuat seperti katalog marketplace, bukan dashboard kosong.</p>
              </div>
              <BadgeCheck className="hidden h-5 w-5 text-emerald-500 sm:block" />
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  ["Token PLN 100K", "Rumah & Tagihan", formatRupiah(102500), "/images/promo-pln.png"],
                  ["Top Up E-Wallet", "Dompet Digital", formatRupiah(101000), "/images/promo-ewallet.png"],
                  ["Voucher Game", "Gaming", formatRupiah(22000), "/images/promo-game.png"],
                  ["Paket Data 10GB", "Telekomunikasi", formatRupiah(65000), "/images/hero-ppob.png"]
                ].map(([title, category, price, image]) => (
                  <ProductTile key={title} title={title} category={category} price={price} image={image} />
                ))}
              </div>
            </CardContent>
          </Card>
          <Card className="overflow-hidden border-0 bg-slate-950 shadow-sm dark:bg-slate-900">
            <CardContent className="relative min-h-full p-6">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_10%,rgba(255,203,5,.24),transparent_28%),radial-gradient(circle_at_10%_90%,rgba(0,100,210,.36),transparent_30%)]" />
              <div className="relative flex h-full min-h-72 flex-col justify-end text-white">
                <Gift className="mb-4 h-8 w-8 text-yellow-300" />
                <p className="text-2xl font-black">Voucher referral aktif</p>
                <p className="mt-2 text-sm leading-6 text-white/82">Bagikan kode referral dan dapatkan komisi setiap transaksi sukses.</p>
              </div>
            </CardContent>
          </Card>
        </section>

        <Card className="border bg-white shadow-sm dark:bg-slate-950">
          <CardHeader className="flex-row items-center justify-between gap-4">
            <div>
              <CardTitle>Quick Action Layanan</CardTitle>
              <p className="mt-1 text-sm text-muted-foreground">Produk yang paling sering dipakai user PPOB.</p>
            </div>
            <div className="hidden items-center gap-2 rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-bold text-emerald-600 sm:flex">
              <BadgeCheck className="h-3.5 w-3.5" />
              Provider dummy aktif
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">{serviceLinks.slice(0, 6).map((service) => <ServiceCard key={service.title} {...service} />)}</div>
          </CardContent>
        </Card>
        <div className="grid gap-6 lg:grid-cols-[1fr_440px]">
          <Card className="border bg-white shadow-sm dark:bg-slate-950"><CardHeader><CardTitle>Chart transaksi bulanan</CardTitle></CardHeader><CardContent><AdminChart /></CardContent></Card>
          <Card className="border bg-white shadow-sm dark:bg-slate-950">
            <CardHeader><CardTitle>Promo dan Operasional</CardTitle></CardHeader>
            <CardContent className="space-y-3 text-sm">
              <Promo icon={<TrendingUp className="h-4 w-4" />} title="Cashback admin fee" text="Promo dummy untuk transaksi PLN dan e-wallet." />
              <Promo icon={<CreditCard className="h-4 w-4" />} title="Referral 1%" text="Komisi otomatis saat referral bertransaksi sukses." />
              <Promo icon={<Clock3 className="h-4 w-4" />} title="Invoice instan" text="Invoice paid dibuat saat transaksi provider sukses." />
            </CardContent>
          </Card>
        </div>

        <section className="grid gap-4 md:grid-cols-3">
          {[
            ["Keamanan saldo", "Semua debit, refund, dan deposit tersimpan sebagai mutasi.", ShieldCheck],
            ["Provider dummy", "Routing produk disiapkan untuk integrasi provider asli.", Zap],
            ["Notifikasi", "Status pending dan sukses mudah dipantau user.", BellRing]
          ].map(([title, text, Icon]) => (
            <Card key={String(title)} className="overflow-hidden border bg-white shadow-sm dark:bg-slate-950">
              <CardContent className="relative p-5">
                <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#0064d2] to-cyan-400" />
                <div>
                  <Icon className="mb-4 h-6 w-6 text-[#0064d2]" />
                  <p className="font-black">{String(title)}</p>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">{String(text)}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </section>

        <Card className="border bg-white shadow-sm dark:bg-slate-950"><CardHeader><CardTitle>Riwayat transaksi terbaru</CardTitle></CardHeader><CardContent><TransactionTable transactions={transactions} /></CardContent></Card>
      </div>
    </DashboardShell>
  );
}

function MiniMetric({ label, value, small = false }: { label: string; value: string; small?: boolean }) {
  return <div className="rounded-2xl bg-white/14 p-3"><p className="text-xs text-white/70">{label}</p><p className={small ? "mt-1 truncate text-sm font-black" : "mt-1 text-2xl font-black"}>{value}</p></div>;
}

function ProductTile({ title, category, price }: { title: string; category: string; price: string; image: string }) {
  const icons: Record<string, React.ReactNode> = {
    "Token PLN 100K": <Bolt className="h-6 w-6" />,
    "Top Up E-Wallet": <WalletCards className="h-6 w-6" />,
    "Voucher Game": <Gamepad2 className="h-6 w-6" />,
    "Paket Data 10GB": <Phone className="h-6 w-6" />
  };
  return (
    <div className="rounded-3xl border bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:border-[#0064d2] hover:shadow-lg dark:bg-slate-900">
      <div className="mb-5 flex items-start justify-between">
        <div className="grid h-12 w-12 place-items-center rounded-2xl bg-blue-50 text-[#0064d2] dark:bg-blue-950">{icons[title]}</div>
        <span className="rounded-full bg-emerald-500/10 px-2.5 py-1 text-xs font-bold text-emerald-600">Instan</span>
      </div>
      <p className="text-xs font-bold text-[#0064d2]">{category}</p>
      <p className="mt-1 font-black">{title}</p>
      <p className="mt-3 font-black text-[#0064d2]">{price}</p>
    </div>
  );
}

function Promo({ icon, title, text }: { icon: React.ReactNode; title: string; text: string }) {
  return (
    <div className="rounded-2xl border bg-white p-4 dark:bg-slate-900">
      <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-cyan-500/10 text-cyan-600">{icon}</div>
      <p className="font-black">{title}</p>
      <p className="mt-1 leading-6 text-muted-foreground">{text}</p>
    </div>
  );
}
