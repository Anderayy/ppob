"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BellRing,
  Bolt,
  CalendarDays,
  CheckCircle2,
  CreditCard,
  Gamepad2,
  Gift,
  HeartPulse,
  Phone,
  ReceiptText,
  Search,
  ShieldCheck,
  Smartphone,
  WalletCards
} from "lucide-react";
import { BrandLogo } from "@/components/layout/brand-logo";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { serviceLinks } from "@/lib/catalog";
import { formatRupiah } from "@/lib/utils";

const quickTabs = [
  { label: "Pulsa", icon: Phone },
  { label: "Paket Data", icon: Smartphone },
  { label: "Token PLN", icon: Bolt },
  { label: "E-Wallet", icon: WalletCards },
  { label: "BPJS", icon: HeartPulse },
  { label: "Voucher Game", icon: Gamepad2 }
];

const promos = [
  { title: "Cashback admin fee PLN", text: "Bayar token dan tagihan lebih hemat", image: "/images/promo-pln.png", position: "bg-[70%_45%]" },
  { title: "Bonus komisi reseller", text: "Referral aktif dapat komisi otomatis", image: "/images/hero-ppob.png", position: "bg-[48%_52%]" },
  { title: "Top up e-wallet instan", text: "GoPay, OVO, DANA, ShopeePay", image: "/images/promo-ewallet.png", position: "bg-[75%_50%]" }
];

const recommendations = [
  { title: "Token PLN mulai 20K", text: "Cocok untuk kebutuhan rumah harian", price: formatRupiah(20500), image: "/images/promo-pln.png", position: "bg-[68%_48%]" },
  { title: "Top Up DANA 100K", text: "Masuk cepat ke nomor tujuan", price: formatRupiah(101000), image: "/images/promo-ewallet.png", position: "bg-[58%_45%]" },
  { title: "Voucher Mobile Legends", text: "Diamond favorit gamer", price: formatRupiah(22000), image: "/images/promo-game.png", position: "bg-[78%_48%]" },
  { title: "BPJS Kesehatan", text: "Bayar iuran bulanan tanpa antre", price: formatRupiah(42500), image: "/images/hero-ppob.png", position: "bg-[42%_62%]" }
];

export function LandingPage() {
  return (
    <main className="min-h-screen bg-[#f5f7fb] text-slate-950 dark:bg-slate-950 dark:text-white">
      <TopNav />

      <section className="relative overflow-hidden bg-gradient-to-b from-[#e8f4ff] via-[#f5f7fb] to-[#f5f7fb] pt-20 dark:from-slate-900 dark:via-slate-950 dark:to-slate-950">
        <div className="absolute inset-0 bg-[url('/images/hero-ppob.png')] bg-cover bg-center opacity-95" />
        <div className="absolute inset-0 bg-gradient-to-b from-white/70 via-[#f5f7fb]/82 to-[#f5f7fb] dark:from-slate-950/74 dark:via-slate-950/86 dark:to-slate-950" />
        <div className="absolute inset-x-0 top-16 h-64 bg-[radial-gradient(circle_at_30%_20%,rgba(0,100,210,.18),transparent_34%),radial-gradient(circle_at_72%_22%,rgba(255,203,5,.22),transparent_28%)]" />
        <div className="pointer-events-none absolute left-[7%] top-36 hidden rounded-3xl bg-white/82 p-4 shadow-xl backdrop-blur md:block animate-float-soft">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-2xl bg-yellow-300 text-[#0064d2]">
              <Bolt className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-400">Token PLN</p>
              <p className="text-sm font-black text-slate-900">Berhasil dibeli</p>
            </div>
          </div>
        </div>
        <div className="pointer-events-none absolute right-[8%] top-40 hidden rounded-3xl bg-[#0064d2] p-4 text-white shadow-xl md:block animate-drift-soft">
          <div className="flex items-center gap-3">
            <WalletCards className="h-8 w-8 text-yellow-300" />
            <div>
              <p className="text-xs font-bold text-white/70">Saldo reseller</p>
              <p className="text-sm font-black">{formatRupiah(1250000)}</p>
            </div>
          </div>
        </div>
        <div className="relative mx-auto max-w-7xl min-w-0 px-4 pb-14 pt-8">
          <motion.div initial={false} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }} className="min-w-0 text-center">
            <p className="mx-auto mb-3 flex w-full max-w-[18rem] items-center justify-center gap-2 rounded-full bg-white px-3 py-1.5 text-center text-[11px] font-bold leading-snug text-[#0064d2] shadow-sm dark:bg-white/10 dark:text-blue-300 sm:max-w-max sm:text-sm">
              <Gift className="h-4 w-4 shrink-0" />
              <span className="min-w-0">Promo transaksi digital tersedia hari ini</span>
            </p>
            <h1 className="mx-0 w-[calc(100vw-3rem)] max-w-full text-balance text-[1.6rem] font-black leading-tight tracking-normal sm:mx-auto sm:w-auto sm:max-w-3xl sm:text-5xl"><span className="block sm:inline">Mau bayar apa</span> <span className="block sm:inline">hari ini?</span></h1>
            <p className="mx-auto mt-3 w-full max-w-[18rem] text-pretty text-sm leading-7 text-slate-600 dark:text-slate-300 sm:max-w-2xl sm:text-base">
              Pulsa, paket data, token PLN, tagihan, e-wallet, dan voucher game dalam satu tempat yang simpel.
            </p>
          </motion.div>

          <motion.div initial={false} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.5 }} className="mx-0 mt-8 w-[calc(100vw-3rem)] max-w-full min-w-0 sm:mx-auto sm:w-auto sm:max-w-5xl">
            <Card className="min-w-0 overflow-hidden rounded-[28px] border border-white/80 bg-white/90 shadow-[0_24px_70px_rgba(15,23,42,.16)] backdrop-blur-xl dark:border-white/10 dark:bg-slate-900/90">
              <CardContent className="p-0">
                <div className="border-b px-4 py-3 sm:px-6">
                  <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
                    {quickTabs.map((tab, index) => (
                      <Link
                        key={tab.label}
                        href="/login"
                        className={`flex min-w-0 items-center gap-2 overflow-hidden rounded-2xl px-3 py-3 text-sm font-black transition sm:px-4 ${index === 0 ? "bg-[#0064d2] text-white shadow-md shadow-blue-500/20" : "bg-slate-100 text-slate-600 hover:bg-blue-50 hover:text-[#0064d2] dark:bg-slate-800 dark:text-slate-300"}`}
                      >
                        <tab.icon className="h-4 w-4" />
                        <span className="min-w-0 truncate">{tab.label}</span>
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="grid gap-3 p-4 sm:p-6 lg:grid-cols-[1.2fr_1fr_1fr_auto] lg:items-end">
                  <Field icon={<Phone className="h-5 w-5" />} label="Nomor pelanggan" value="08xx xxxx xxxx" />
                  <Field icon={<ReceiptText className="h-5 w-5" />} label="Produk" value="Pulsa Telkomsel 50K" />
                  <Field icon={<CalendarDays className="h-5 w-5" />} label="Estimasi proses" value="Real-time" />
                  <Button asChild className="h-[58px] rounded-2xl bg-[#ffcb05] px-7 text-base font-black text-slate-950 hover:bg-yellow-300">
                    <Link href="/login">
                      Cari Produk <Search className="h-5 w-5" />
                    </Link>
                  </Button>
                </div>

                <div className="border-t bg-blue-50/70 px-4 py-3 text-sm font-semibold text-[#0064d2] dark:bg-blue-950/30 dark:text-blue-300 sm:px-6">
                  Login untuk bayar langsung, cek invoice, dan pantau saldo transaksi.
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {promos.map((promo) => (
              <Card key={promo.title} className="group overflow-hidden rounded-3xl border-0 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl dark:bg-slate-900">
                <CardContent className="p-0">
                  <div className={`relative h-32 bg-cover ${promo.position}`} style={{ backgroundImage: `url(${promo.image})` }}>
                    <div className="absolute inset-0 bg-gradient-to-br from-slate-950/12 via-transparent to-[#0064d2]/18" />
                    <div className="absolute left-4 top-4 grid h-10 w-10 place-items-center rounded-2xl bg-white/90 text-[#0064d2] shadow-sm backdrop-blur">
                      <Gift className="h-5 w-5" />
                    </div>
                  </div>
                  <div className="p-5">
                    <p className="text-lg font-black text-slate-950 dark:text-white">{promo.title}</p>
                    <p className="mt-2 text-sm font-medium leading-6 text-muted-foreground">{promo.text}</p>
                    <Link href="/login" className="mt-4 inline-flex items-center gap-1 text-sm font-black text-[#0064d2]">
                      Ambil promo <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="layanan" className="mx-auto max-w-7xl px-4 py-12">
        <SectionHeader title="Layanan paling sering dipakai" action="Lihat semua" />
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {serviceLinks.slice(0, 6).map((service) => (
            <Link key={service.title} href="/login" className="min-w-0 rounded-3xl border bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:border-[#0064d2] hover:shadow-lg dark:bg-slate-900">
              <div className="mb-4 grid h-12 w-12 place-items-center rounded-2xl bg-blue-50 text-[#0064d2] dark:bg-blue-950">
                <service.icon className="h-6 w-6" />
              </div>
              <p className="break-words font-black leading-snug">{service.title}</p>
              <p className="mt-1 break-words text-xs font-medium leading-snug text-muted-foreground">{service.category}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-8">
        <SectionHeader title="Promo dan rekomendasi" action="Cek promo" />
        <div className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {recommendations.map((item) => (
            <Card key={item.title} className="overflow-hidden rounded-3xl border-0 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl dark:bg-slate-900">
              <CardContent className="p-0">
                <div className={`relative h-36 bg-cover ${item.position} p-5 text-white`} style={{ backgroundImage: `url(${item.image})` }}>
                  <div className="absolute inset-0 bg-gradient-to-br from-slate-950/45 via-[#0064d2]/25 to-transparent" />
                  <BellRing className="relative h-7 w-7 text-yellow-300 drop-shadow" />
                </div>
                <div className="p-5">
                  <p className="font-black">{item.title}</p>
                  <p className="mt-2 text-sm text-muted-foreground">{item.text}</p>
                  <div className="mt-4 flex items-center justify-between">
                    <p className="font-black text-[#0064d2]">{item.price}</p>
                    <Button asChild size="sm" variant="outline" className="rounded-full">
                      <Link href="/login">Pilih</Link>
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-8">
        <div className="grid gap-5 lg:grid-cols-[1.1fr_.9fr]">
          <Card className="overflow-hidden rounded-[32px] border-0 bg-[url('/images/hero-ppob.png')] bg-cover bg-[35%_52%] shadow-sm">
            <CardContent className="relative min-h-[320px] p-6 sm:p-8">
              <div className="absolute inset-0 bg-gradient-to-r from-white/96 via-white/82 to-white/20 dark:from-slate-950/96 dark:via-slate-950/82 dark:to-slate-950/20" />
              <div className="relative max-w-xl">
                <p className="text-sm font-black uppercase tracking-[0.18em] text-[#0064d2]">Belanja cepat</p>
                <h2 className="mt-3 text-3xl font-black tracking-normal sm:text-4xl">Semua produk digital yang sering dicari ada di satu halaman.</h2>
                <p className="mt-4 leading-7 text-muted-foreground">Dari pulsa harian sampai tagihan bulanan, user bisa langsung pilih kategori, isi nomor pelanggan, bayar, dan simpan invoice.</p>
                <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {["Pulsa", "PLN", "PDAM", "BPJS", "E-Wallet", "Game"].map((item) => (
                    <div key={item} className="rounded-2xl bg-white/78 p-3 text-sm font-black shadow-sm backdrop-blur dark:bg-white/10">{item}</div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="grid gap-4">
            {[
              ["01", "Pilih layanan", "Cari produk sesuai kebutuhan pelanggan."],
              ["02", "Isi nomor tujuan", "Validasi nomor pelanggan atau ID game."],
              ["03", "Bayar dan simpan invoice", "Saldo berubah otomatis dan invoice tercatat."]
            ].map(([num, title, text]) => (
              <Card key={num} className="overflow-hidden rounded-3xl border-0 bg-[url('/images/hero-ppob.png')] bg-cover bg-[80%_50%] shadow-sm">
                <CardContent className="relative p-5">
                  <div className="absolute inset-0 bg-white/90 backdrop-blur-[1px] dark:bg-slate-950/88" />
                  <div className="relative flex items-start gap-4">
                    <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-[#0064d2] text-sm font-black text-white">{num}</div>
                    <div>
                      <p className="font-black">{title}</p>
                      <p className="mt-1 text-sm leading-6 text-muted-foreground">{text}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-8">
        <SectionHeader title="Pilih kebutuhanmu" action="Mulai transaksi" />
        <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {[
            ["Rumah & Tagihan", "PLN, PDAM, BPJS, internet rumah", "/images/promo-pln.png", "bg-[62%_50%]"],
            ["Komunikasi Harian", "Pulsa dan paket data semua operator", "/images/hero-ppob.png", "bg-[45%_46%]"],
            ["Dompet Digital", "Top up e-wallet untuk belanja harian", "/images/promo-ewallet.png", "bg-[68%_50%]"],
            ["Gaming", "Voucher dan top up game favorit", "/images/promo-game.png", "bg-[74%_50%]"]
          ].map(([title, text, image, pos]) => (
            <Card key={title} className="group overflow-hidden rounded-[28px] border-0 shadow-sm">
              <CardContent className="relative min-h-64 p-0">
                <div className={`absolute inset-0 bg-cover ${pos} transition duration-500 group-hover:scale-105`} style={{ backgroundImage: `url(${image})` }} />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/82 via-slate-950/18 to-transparent" />
                <div className="absolute bottom-0 p-5 text-white">
                  <p className="text-xl font-black">{title}</p>
                  <p className="mt-2 text-sm font-medium text-white/82">{text}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-8">
        <div className="grid gap-5 lg:grid-cols-3">
          <Card className="overflow-hidden rounded-[32px] border-0 bg-white shadow-sm dark:bg-slate-900 lg:col-span-2">
            <CardContent className="grid gap-0 p-0 md:grid-cols-[.9fr_1.1fr]">
              <div className="min-h-80 bg-[url('/images/promo-ewallet.png')] bg-cover bg-[62%_50%]" />
              <div className="p-6 sm:p-8">
                <p className="text-sm font-black uppercase tracking-[0.18em] text-[#0064d2]">Untuk reseller</p>
                <h2 className="mt-3 text-3xl font-black tracking-normal">Pantau saldo, transaksi, dan invoice dari dashboard yang rapi.</h2>
                <p className="mt-4 leading-7 text-muted-foreground">User bisa transaksi berulang, admin bisa approve deposit, cek laporan, manage produk, dan refund transaksi gagal dengan alur yang jelas.</p>
                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {["Deposit pending", "Invoice otomatis", "Mutasi saldo", "Referral komisi"].map((item) => (
                    <div key={item} className="rounded-2xl border bg-slate-50 p-4 text-sm font-black dark:bg-slate-950">{item}</div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="overflow-hidden rounded-[32px] border-0 bg-[url('/images/promo-game.png')] bg-cover bg-[70%_50%] shadow-sm">
            <CardContent className="relative min-h-80 p-6">
              <div className="absolute inset-0 bg-gradient-to-t from-[#0064d2]/92 via-[#0064d2]/42 to-transparent" />
              <div className="relative flex h-full min-h-68 flex-col justify-end text-white">
                <p className="text-4xl font-black">24/7</p>
                <p className="mt-2 text-xl font-black">Siap untuk demo client</p>
                <p className="mt-2 text-sm leading-6 text-white/82">Landing, dashboard user, admin panel, transaksi dummy, dan invoice sudah terhubung database.</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <section id="keunggulan" className="mx-auto max-w-7xl px-4 py-12">
        <div className="rounded-[32px] bg-white p-5 shadow-sm dark:bg-slate-900 sm:p-8">
          <SectionHeader title="Kenapa pakai Belanjapulsa.com?" />
          <div className="mt-6 grid gap-4 md:grid-cols-4">
            {[
              ["Transaksi cepat", "Dummy provider flow siap disambungkan ke API nyata."],
              ["Saldo tercatat", "Mutasi saldo, refund, dan deposit tersimpan rapi."],
              ["Invoice otomatis", "Invoice langsung muncul setelah pembayaran sukses."],
              ["Admin lengkap", "Kelola user, produk, deposit, transaksi, dan laporan."]
            ].map(([title, text]) => (
              <div key={title} className="rounded-3xl bg-slate-50 p-5 dark:bg-slate-950">
                <CheckCircle2 className="mb-4 h-6 w-6 text-emerald-500" />
                <p className="font-black">{title}</p>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="mt-8 border-t bg-white py-8 dark:bg-slate-950">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 sm:flex-row sm:items-center sm:justify-between">
          <BrandLogo />
          <div className="flex items-center gap-2 text-sm font-semibold text-muted-foreground">
            <ShieldCheck className="h-4 w-4 text-emerald-500" />
            Transaksi aman, invoice rapi, dashboard siap demo.
          </div>
        </div>
      </footer>
    </main>
  );
}

function TopNav() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b bg-white/95 backdrop-blur dark:bg-slate-950/95">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-2 px-4">
        <Link href="/" className="min-w-0">
          <BrandLogo className="max-w-[210px]" />
        </Link>
        <nav className="hidden items-center gap-6 text-sm font-bold text-slate-600 dark:text-slate-300 md:flex">
          <a href="#layanan">Layanan</a>
          <a href="#keunggulan">Keunggulan</a>
          <Link href="/dashboard/transactions">Pesanan</Link>
        </nav>
        <div className="flex shrink-0 items-center gap-1 sm:gap-2">
          <div className="hidden sm:block">
            <ThemeToggle />
          </div>
          <Button asChild variant="outline" size="sm" className="rounded-full">
            <Link href="/login">Masuk</Link>
          </Button>
          <Button asChild size="sm" className="hidden rounded-full bg-[#0064d2] sm:inline-flex">
            <Link href="/register">Daftar</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}

function Field({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="rounded-2xl border bg-white p-4 dark:bg-slate-950">
      <div className="mb-2 flex items-center gap-2 text-xs font-black uppercase tracking-[0.12em] text-slate-400">
        {icon}
        {label}
      </div>
      <p className="truncate text-base font-black">{value}</p>
    </div>
  );
}

function SectionHeader({ title, action }: { title: string; action?: string }) {
  return (
    <div className="flex items-end justify-between gap-4">
      <h2 className="text-2xl font-black tracking-normal sm:text-3xl">{title}</h2>
      {action && (
        <Link href="/login" className="hidden items-center gap-1 text-sm font-black text-[#0064d2] sm:flex">
          {action} <ArrowRight className="h-4 w-4" />
        </Link>
      )}
    </div>
  );
}
