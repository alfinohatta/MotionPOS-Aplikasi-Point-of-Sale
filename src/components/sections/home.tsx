'use client';

import { useState } from 'react';
import CharacterViewer from '@/components/3d/character-viewer';
import { Button } from '@/components/ui/button';
import { Loader2 } from 'lucide-react';
import Link from 'next/link';
import { selectAnimation } from '@/ai/flows/dynamically-select-animation';

export default function HomeSection() {
  const [animation, setAnimation] = useState('idle');
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const handleAnimationTrigger = async (description: string) => {
    setIsLoading(true);
    try {
      const result = await selectAnimation({ posOperationDescription: description });
      setAnimation(result.animationName);
    } catch (error) {
      console.error('Gagal memilih animasi:', error);
      setAnimation('error');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="home" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="grid gap-6 lg:grid-cols-1 lg:gap-12 xl:grid-cols-1">
          <div className="flex flex-col justify-center items-center space-y-4 text-center">
            <div className="space-y-4">
              <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none font-headline text-balance">
                Titik Penjualan Anda, Kini Punya Kepribadian
              </h1>
              <p className="max-w-[700px] mx-auto text-muted-foreground md:text-xl text-balance">
                MotionPOS mengubah transaksi dingin dan standar menjadi momen interaktif yang menyenangkan. Sistem kami menggunakan karakter 3D dinamis yang merespons penjualan, pengembalian, dan interaksi pelanggan secara real-time, menciptakan pengalaman yang lebih manusiawi dan menarik bagi semua orang.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 mt-4 justify-center">
              <Button size="lg" asChild>
                <Link href="#pricing">Jelajahi Paket Kami</Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="#contact">Pesan Demo Langsung</Link>
              </Button>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-md min-h-[300px] h-[50vh]">
            <CharacterViewer animationName={animation} />
            {isLoading && (
              <div className="absolute inset-0 flex items-center justify-center bg-background/30 backdrop-blur-sm rounded-lg">
                <Loader2 className="h-10 w-10 animate-spin text-primary" />
              </div>
            )}
          </div>
           <div className="flex flex-wrap gap-2 justify-center">
              <Button variant="outline" size="sm" onClick={() => handleAnimationTrigger('Pembayaran berhasil diterima dari pelanggan.')} disabled={isLoading}>
                Pembayaran Diterima
              </Button>
              <Button variant="outline" size="sm" onClick={() => handleAnimationTrigger('Memproses permintaan pengembalian dana.')} disabled={isLoading}>
                Memproses
              </Button>
              <Button variant="outline" size="sm" onClick={() => handleAnimationTrigger('Kartu kredit ditolak.')} disabled={isLoading}>
                Error
              </Button>
              <Button variant="outline" size="sm" onClick={() => handleAnimationTrigger('Konfirmasi pesanan pelanggan.')} disabled={isLoading}>
                Konfirmasi
              </Button>
            </div>
        </div>
      </div>
    </section>
  );
}
