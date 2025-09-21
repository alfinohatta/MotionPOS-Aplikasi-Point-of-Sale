'use client';

import { useState } from 'react';
import CharacterViewer from '@/components/3d/character-viewer';
import { Button } from '@/components/ui/button';
import { Loader2 } from 'lucide-react';
import Link from 'next/link';

export default function HomeSection() {
  const [animation, setAnimation] = useState('idle');
  const [isLoading, setIsLoading] = useState<boolean>(false);

  return (
    <section id="home" className="w-full pt-12 md:pt-24 lg:pt-32 border-b">
      <div className="container px-4 md:px-6">
        <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 xl:gap-16 items-center">
          <div className="flex flex-col justify-center space-y-4">
            <div className="space-y-4">
              <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none font-headline text-balance">
                Berikan Kepribadian pada Titik Penjualan Anda
              </h1>
              <p className="max-w-[600px] text-muted-foreground md:text-xl text-balance">
                MotionPOS mengubah transaksi standar yang tidak personal menjadi momen yang menyenangkan dan tak terlupakan. Sistem kami menggunakan karakter 3D dinamis yang bereaksi terhadap penjualan, pengembalian uang, dan interaksi pelanggan, menciptakan pengalaman yang lebih menarik bagi semua orang.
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
          <div className="relative w-full min-h-[300px] h-[60vh] lg:h-[70vh]">
            <CharacterViewer animationName={animation} />
            {isLoading && (
              <div className="absolute inset-0 flex items-center justify-center bg-background/30 backdrop-blur-sm rounded-lg">
                <Loader2 className="h-10 w-10 animate-spin text-primary" />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
