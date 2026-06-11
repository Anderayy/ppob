import { PrismaClient, Prisma } from "@prisma/client";
import { hash } from "bcryptjs";

const prisma = new PrismaClient();

const categories = [
  ["Pulsa", "pulsa", "Phone", "Produk pulsa semua operator"],
  ["Paket Data", "paket-data", "Smartphone", "Paket internet operator seluler"],
  ["PLN", "pln", "Bolt", "Token dan tagihan listrik PLN"],
  ["PDAM", "pdam", "Droplets", "Pembayaran air wilayah Indonesia"],
  ["BPJS", "bpjs", "HeartPulse", "Pembayaran BPJS Kesehatan"],
  ["E-Wallet", "e-wallet", "WalletCards", "Top up dompet digital"],
  ["Internet", "internet", "Wifi", "Internet rumah"],
  ["TV Kabel", "tv-kabel", "Tv", "TV berlangganan"],
  ["Voucher Game", "voucher-game", "Gamepad2", "Voucher dan diamond game"],
  ["Multifinance", "multifinance", "Landmark", "Pembayaran cicilan multifinance"]
];

function product(categorySlug: string, name: string, providerName: string, price: number, fee = 1000) {
  return { categorySlug, name, providerName, price, fee };
}

const productRows = [
  ...[5000, 10000, 20000, 50000, 100000].map((v) => product("pulsa", `Pulsa Telkomsel ${v / 1000}K`, "Telkomsel", v + 1500)),
  ...[5000, 10000, 20000, 50000].map((v) => product("pulsa", `Pulsa Indosat ${v / 1000}K`, "Indosat", v + 1300)),
  ...[5000, 10000, 25000, 50000].map((v) => product("pulsa", `Pulsa XL ${v / 1000}K`, "XL", v + 1200)),
  ...[10000, 20000, 50000].map((v) => product("pulsa", `Pulsa Axis ${v / 1000}K`, "Axis", v + 1200)),
  ...["Telkomsel 3GB 7 Hari", "Telkomsel 10GB 30 Hari", "XL 5GB 15 Hari", "XL 12GB 30 Hari", "Indosat 4GB 14 Hari", "Indosat 15GB 30 Hari", "Tri 8GB 30 Hari", "Smartfren Unlimited 28 Hari"].map((name, i) => product("paket-data", `Paket Data ${name}`, name.split(" ")[0], [22000, 65000, 33000, 78000, 27000, 72000, 45000, 85000][i])),
  ...[20000, 50000, 100000, 200000, 500000].map((v) => product("pln", `Token PLN ${v / 1000}K`, "PLN", v, 2500)),
  product("pln", "Tagihan PLN Pascabayar", "PLN", 185000, 3000),
  product("pln", "Tagihan PLN Bisnis", "PLN", 350000, 5000),
  product("pdam", "PDAM Jakarta", "PDAM", 125000, 2500),
  product("pdam", "PDAM Bandung", "PDAM", 98000, 2500),
  product("pdam", "PDAM Surabaya", "PDAM", 112000, 2500),
  product("bpjs", "BPJS Kelas 1 1 Bulan", "BPJS", 150000, 2500),
  product("bpjs", "BPJS Kelas 2 1 Bulan", "BPJS", 100000, 2500),
  product("bpjs", "BPJS Kelas 3 1 Bulan", "BPJS", 42000, 2500),
  ...["GoPay", "OVO", "DANA", "ShopeePay", "LinkAja"].flatMap((wallet) => [25000, 50000, 100000, 200000].map((v) => product("e-wallet", `${wallet} Top Up ${v / 1000}K`, wallet, v, 1000))),
  product("internet", "IndiHome 30 Mbps", "Telkom", 320000, 3500),
  product("internet", "Biznet Home 75 Mbps", "Biznet", 375000, 3500),
  product("tv-kabel", "Transvision Basic", "Transvision", 150000, 2500),
  product("tv-kabel", "First Media Combo", "First Media", 420000, 3500),
  ...["Mobile Legends 86 Diamond", "Mobile Legends 172 Diamond", "Free Fire 140 Diamond", "Free Fire 355 Diamond", "PUBG 325 UC", "Valorant 420 Points", "Genshin Impact Welkin"].map((name, i) => product("voucher-game", name, name.split(" ")[0], [22000, 43000, 20000, 50000, 76000, 52000, 79000][i])),
  product("multifinance", "Adira Finance", "Adira", 750000, 5000),
  product("multifinance", "FIFGROUP", "FIF", 680000, 5000)
];

async function main() {
  await prisma.notification.deleteMany();
  await prisma.activityLog.deleteMany();
  await prisma.commission.deleteMany();
  await prisma.referral.deleteMany();
  await prisma.invoice.deleteMany();
  await prisma.balanceMutation.deleteMany();
  await prisma.deposit.deleteMany();
  await prisma.transaction.deleteMany();
  await prisma.product.deleteMany();
  await prisma.productCategory.deleteMany();
  await prisma.provider.deleteMany();
  await prisma.promo.deleteMany();
  await prisma.session.deleteMany();
  await prisma.account.deleteMany();
  await prisma.user.deleteMany();

  const provider = await prisma.provider.create({
    data: { name: "NusaPay Aggregator", code: "NUSAPAY", baseUrl: "https://sandbox.provider.local/api", apiKeyMasked: "np_live_****_masked", priority: 1 }
  });

  const categoryMap = new Map<string, string>();
  for (const [name, slug, icon, description] of categories) {
    const category = await prisma.productCategory.create({ data: { name, slug, icon, description } });
    categoryMap.set(slug, category.id);
  }

  for (const row of productRows) {
    const code = row.name.toUpperCase().replace(/[^A-Z0-9]+/g, "_").replace(/^_|_$/g, "");
    await prisma.product.create({
      data: {
        categoryId: categoryMap.get(row.categorySlug)!,
        providerId: provider.id,
        name: row.name,
        code,
        providerName: row.providerName,
        type: row.categorySlug,
        description: `${row.name} diproses melalui provider dummy realistis.`,
        costPrice: new Prisma.Decimal(row.price * 0.96),
        sellPrice: new Prisma.Decimal(row.price),
        adminFee: new Prisma.Decimal(row.fee)
      }
    });
  }

  const admin = await prisma.user.create({
    data: {
      name: "Admin Belanjapulsa",
      email: "admin@belanjapulsa.com",
      phone: "081111111111",
      password: await hash("admin123456", 12),
      role: "ADMIN",
      balance: 10000000,
      referralCode: "ADMINNUSA"
    }
  });

  const user = await prisma.user.create({
    data: {
      name: "User Demo",
      email: "user@belanjapulsa.com",
      phone: "082222222222",
      password: await hash("user123456", 12),
      balance: 500000,
      referralCode: "USERNUSA",
      referredById: admin.id
    }
  });

  const products = await prisma.product.findMany({ take: 20, include: { category: true } });
  for (let i = 0; i < products.length; i++) {
    const p = products[i];
    const status = i % 7 === 0 ? "FAILED" : i % 5 === 0 ? "PENDING" : "SUCCESS";
    const total = p.sellPrice.plus(p.adminFee);
    const trx = await prisma.transaction.create({
      data: {
        userId: user.id,
        productId: p.id,
        transactionNumber: `TRX-SEED-${String(i + 1).padStart(3, "0")}`,
        customerNumber: `08${Math.floor(1000000000 + Math.random() * 8999999999)}`,
        customerName: i % 3 === 0 ? "Pelanggan Demo" : null,
        productName: p.name,
        categoryName: p.category.name,
        price: p.sellPrice,
        adminFee: p.adminFee,
        totalAmount: total,
        status,
        serialNumber: status === "SUCCESS" && /Token|Voucher|Diamond|UC|Points|Welkin/i.test(p.name) ? "12345678901234567890" : null,
        paidAt: status === "SUCCESS" ? new Date() : null
      }
    });
    if (status === "SUCCESS") {
      const invoice = await prisma.invoice.create({
        data: {
          invoiceNumber: `INV-SEED-${String(i + 1).padStart(3, "0")}`,
          userId: user.id,
          transactionId: trx.id,
          subtotal: p.sellPrice,
          adminFee: p.adminFee,
          total,
          status: "PAID",
          paidAt: new Date()
        }
      });
      await prisma.transaction.update({ where: { id: trx.id }, data: { invoiceId: invoice.id } });
    }
  }

  for (let i = 0; i < 5; i++) {
    await prisma.deposit.create({
      data: {
        userId: user.id,
        depositNumber: `DEP-SEED-${String(i + 1).padStart(3, "0")}`,
        method: i % 2 === 0 ? "BANK_TRANSFER" : "QRIS",
        amount: [100000, 250000, 500000, 750000, 1000000][i],
        status: i < 2 ? "SUCCESS" : "PENDING",
        approvedById: i < 2 ? admin.id : null,
        approvedAt: i < 2 ? new Date() : null
      }
    });
  }

  await prisma.promo.createMany({
    data: [
      { code: "HEMATPLN", title: "Diskon PLN", description: "Diskon admin fee PLN", discountType: "FLAT", discountValue: 1000, minTransaction: 50000, expiredAt: new Date("2027-01-01") },
      { code: "EWALLET5", title: "E-Wallet 5%", description: "Cashback top up e-wallet", discountType: "PERCENTAGE", discountValue: 5, minTransaction: 100000, maxDiscount: 10000, expiredAt: new Date("2027-01-01") },
      { code: "GAMEON", title: "Voucher Game", description: "Promo voucher game", discountType: "FLAT", discountValue: 5000, minTransaction: 50000, expiredAt: new Date("2027-01-01") }
    ]
  });
}

main()
  .then(async () => prisma.$disconnect())
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
