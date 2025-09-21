import React from 'react';
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { BarChart, Users, ShoppingCart, Package, CreditCard, Bot } from "lucide-react";

const services = [
  {
    icon: <ShoppingCart />,
    title: "Antarmuka Penjualan Intuitif",
    description: "Lakukan transaksi dengan kecepatan kilat melalui antarmuka yang dirancang untuk efisiensi maksimal. Desain kami yang bersih meminimalkan waktu pelatihan staf dan mengurangi kesalahan input."
  },
  {
    icon: <Package />,
    title: "Sinkronisasi Inventaris Real-Time",
    description: "Ucapkan selamat tinggal pada penjualan barang yang habis. Stok diperbarui secara otomatis di semua saluran penjualan—online dan offline—dengan setiap transaksi, pengembalian, atau transfer."
  },
  {
    icon: <BarChart />,
    title: "Analitik yang Mendalam & Dapat Ditindaklanjuti",
    description: "Melampaui angka penjualan dasar. Dasbor kami yang kuat membantu Anda mengidentifikasi tren, produk terlaris, jam sibuk, dan kinerja staf untuk keputusan bisnis yang lebih cerdas."
  },
  {
    icon: <Users />,
    title: "Manajemen Hubungan Pelanggan (CRM)",
    description: "Bangun loyalitas yang langgeng. Lacak riwayat pembelian, kelola profil pelanggan, dan terapkan program hadiah yang dipersonalisasi untuk mendorong kunjungan berulang."
  },
  {
    icon: <CreditCard />,
    title: "Pemrosesan Pembayaran Terintegrasi",
    description: "Terima berbagai metode pembayaran, mulai dari kartu kredit dan debit hingga dompet digital dan kode QR, melalui gateway pembayaran terkemuka yang aman dan andal."
  },
  {
    icon: <Bot />,
    title: "Interaksi Karakter AI yang Menarik",
    description: "Inilah inti dari MotionPOS. Karakter 3D yang digerakkan oleh AI memberikan umpan balik visual yang menyenangkan, mengubah setiap transaksi menjadi pengalaman yang berkesan dan positif."
  }
];

export default function ServicesSection() {
  return (
    <section id="services" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6 perspective-1000">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">Fitur</div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Lebih dari Sekadar POS, Sebuah Pengalaman</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              MotionPOS adalah platform lengkap yang dirancang untuk menyederhanakan operasi, memikat pelanggan, dan memberikan wawasan untuk pertumbuhan. Setiap fitur dibuat untuk memberdayakan bisnis Anda, dari kasir hingga ruang rapat.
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
