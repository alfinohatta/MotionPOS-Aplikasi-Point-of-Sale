'use client';

import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Image from 'next/image';

export default function HomeSection() {
  return (
    <section id="home" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 xl:grid-cols-2 items-center">
          <div className="flex flex-col justify-center space-y-4">
            <div className="space-y-4">
              <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none font-headline text-balance">
                Titik Penjualan Anda, Kini Punya Kepribadian
              </h1>
              <p className="max-w-[700px] text-muted-foreground md:text-xl text-balance">
                MotionPOS mengubah transaksi dingin dan standar menjadi momen interaktif yang menyenangkan. Sistem kami menggunakan antarmuka yang bersih dan modern untuk menciptakan pengalaman yang lebih manusiawi dan menarik bagi semua orang.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 mt-4">
              <Button size="lg" asChild>
                <Link href="#pricing">Jelajahi Paket Kami</Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="#contact">Pesan Demo Langsung</Link>
              </Button>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-md min-h-[300px] h-[50vh]">
             <Image
                src="https://picsum.photos/seed/pos-terminal/600/800"
                alt="Modern Point of Sale terminal"
                fill
                className="object-contain"
                data-ai-hint="pos terminal"
             />
          </div>
        </div>
      </div>
    </section>
  );
}
