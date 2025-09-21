import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Check } from "lucide-react";
import Link from "next/link";

const pricingTiers = [
  {
    name: "Pemula",
    price: "$49",
    period: "/bulan",
    description: "Sempurna untuk bisnis baru atau toko satu lokasi yang baru memulai.",
    features: [
      "1 Lisensi Register",
      "Fitur POS Inti",
      "Animasi Karakter Standar",
      "Dasbor Analitik Penjualan",
      "Dukungan Komunitas & Email"
    ],
    isPopular: false,
  },
  {
    name: "Pro",
    price: "$99",
    period: "/bulan",
    description: "Solusi lengkap untuk bisnis yang sedang berkembang yang membutuhkan lebih banyak kekuatan.",
    features: [
      "Hingga 3 Register",
      "Semua yang ada di Pemula, plus:",
      "Manajemen Inventaris Lanjutan",
      "Alat Loyalitas Pelanggan",
      "Dukungan Email & Obrolan Prioritas"
    ],
    isPopular: true,
  },
  {
    name: "Perusahaan",
    price: "Kustom",
    period: "",
description: "Dibuat khusus untuk bisnis multi-lokasi dan waralaba.",
    features: [
      "Register & Lokasi Tidak Terbatas",
      "Semua yang ada di Pro, plus:",
      "Desain Karakter & Animasi Kustom",
      "Akses API Penuh & Integrasi Kustom",
      "Manajer Akun Khusus & SLA"
    ],
    isPopular: false,
  }
];

export default function PricingSection() {
  return (
    <section id="pricing" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">Harga</div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Temukan yang Paling Sesuai untuk Bisnis Anda</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Kami menawarkan harga yang sederhana dan transparan yang dapat disesuaikan dengan Anda. Pilih paket yang memenuhi kebutuhan Anda hari ini, dan ketahuilah bahwa kami akan ada di sini untuk mendukung Anda saat Anda berkembang. Tanpa biaya tersembunyi, tanpa kontrak jangka panjang.
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto py-12">
          {pricingTiers.map((tier) => (
            <Card key={tier.name} className={`flex flex-col ${tier.isPopular ? 'border-primary ring-2 ring-primary shadow-2xl' : ''}`}>
              {tier.isPopular && (
                <div className="bg-primary text-primary-foreground text-center py-1.5 text-sm font-semibold rounded-t-lg">Paling Populer</div>
              )}
              <CardHeader className="items-center text-center">
                <CardTitle className="text-2xl font-headline">{tier.name}</CardTitle>
                <div className="flex items-baseline">
                    <span className="text-4xl font-bold">{tier.price}</span>
                    {tier.period && <span className="text-muted-foreground">{tier.period}</span>}
                </div>
                <CardDescription>{tier.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                <ul className="space-y-3">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2">
                      <Check className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button asChild className="w-full" variant={tier.isPopular ? "default" : "outline"}>
                  <Link href="#contact">{tier.name === "Enterprise" ? "Hubungi Penjualan" : "Memulai"}</Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
