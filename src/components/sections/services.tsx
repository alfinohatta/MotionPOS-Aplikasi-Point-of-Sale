import React from 'react';
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { BarChart, Users, ShoppingCart, Package, CreditCard, Bot } from "lucide-react";

const services = [
  {
    icon: <ShoppingCart />,
    title: "Antarmuka Penjualan yang Intuitif",
    description: "Proses transaksi secepat kilat. Desain kami yang bersih dan ramah pengguna meminimalkan waktu pelatihan dan mengurangi kesalahan di konter."
  },
  {
    icon: <Package />,
    title: "Sinkronisasi Inventaris Real-Time",
    description: "Jangan pernah menjual barang yang kehabisan stok lagi. Level inventaris Anda diperbarui secara otomatis di semua saluran dengan setiap penjualan dan pengembalian."
  },
  {
    icon: <BarChart />,
    title: "Analitik yang Dapat Ditindaklanjuti",
    description: "Lebih dari sekadar angka penjualan dasar. Identifikasi produk terlaris, jam tersibuk, dan staf berkinerja terbaik untuk membuat keputusan bisnis yang lebih cerdas."
  },
  {
    icon: <Users />,
    title: "CRM Pelanggan Terintegrasi",
    description: "Bangun hubungan yang langgeng. Lacak riwayat pembelian pelanggan, kelola informasi kontak, dan terapkan program loyalitas yang ditargetkan dengan mudah."
  },
  {
    icon: <CreditCard />,
    title: "Pemrosesan Pembayaran yang Fleksibel",
    description: "Terima semua kartu kredit utama, pembayaran seluler, dan kartu hadiah melalui integrasi gateway pembayaran kami yang aman dan andal."
  },
  {
    icon: <Bot />,
    title: "Interaksi Karakter yang Menarik",
    description: "Jantung dari MotionPOS. Karakter animasi yang ramah memberikan umpan balik yang menyenangkan untuk penjualan, kesalahan, dan konfirmasi, membuat pembayaran menjadi menyenangkan."
  }
];

export default function ServicesSection() {
  return (
    <section id="services" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6 perspective-1000">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">Fitur</div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">POS yang Lebih Cerdas dan Personal</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              MotionPOS lebih dari sekadar mesin kasir. Ini adalah platform all-in-one yang kuat yang dirancang untuk menyederhanakan operasi Anda, melibatkan pelanggan Anda, dan memberikan wawasan yang Anda butuhkan untuk mengembangkan bisnis Anda dari bawah ke atas.
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-5xl gap-8 py-12 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <Card key={service.title} className="card-3d bg-secondary/20 border-primary/20 hover:border-primary transition-all duration-300">
              <CardHeader className="flex flex-col items-center text-center gap-4">
                <div className="bg-primary/20 text-primary p-4 rounded-full animate-float">
                  {React.cloneElement(service.icon, { className: "w-8 h-8" })}
                </div>
                <div className="grid gap-1">
                  <CardTitle>{service.title}</CardTitle>
                  <CardDescription>{service.description}</CardDescription>
                </div>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
