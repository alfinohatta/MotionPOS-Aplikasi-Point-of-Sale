import Image from 'next/image';
import { Card, CardContent } from "@/components/ui/card";
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const events = [
  {
    id: "event_webinar_1",
    date: "26 Oktober 2024",
    title: "Webinar: Psikologi di Balik Pembayaran yang Menyenangkan",
    description: "Bergabunglah dengan Kepala Desain Interaksi kami, David Evans, saat ia membedah bagaimana umpan balik animasi dapat mengurangi kecemasan pelanggan dan meningkatkan kepuasan selama proses pembayaran.",
    type: "Webinar Online",
    imageId: "event_image_2"
  },
  {
    id: "event_conference_1",
    date: "12-14 November 2024",
    title: "Pameran Dagang Ritel Inovatif 2024",
    description: "Kunjungi kami di stan #345 untuk demo langsung MotionPOS. Saksikan karakter AI terbaru kami, coba integrasi perangkat keras, dan temui langsung para pendiri. Diskon eksklusif tersedia di lokasi!",
    type: "Konferensi Tatap Muka",
    imageId: "event_image_1"
  }
];

export default function EventsSection() {
  return (
    <section id="events" className="w-full py-12 md:py-24 lg:py-32 bg-secondary/20">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">Acara</div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Terhubung, Belajar, dan Berinovasi Bersama Kami</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Kami aktif terlibat dalam komunitas ritel dan teknologi. Ikuti webinar kami untuk mendapatkan wawasan dari para ahli kami, atau temui kami secara langsung di acara industri untuk melihat bagaimana MotionPOS dapat merevolusi bisnis Anda.
            </p>
          </div>
        </div>
        <div className="grid gap-8 max-w-4xl mx-auto py-12">
          {events.map((event) => {
            const placeholder = PlaceHolderImages.find(p => p.id === event.imageId);
            return (
              <Card key={event.title} className="grid md:grid-cols-3 overflow-hidden shadow-md">
                {placeholder && (
                   <div className="md:col-span-1 bg-muted flex items-center justify-center">
                    <Image
                      src={placeholder.imageUrl}
                      alt={placeholder.description}
                      width={600}
                      height={400}
                      className="object-cover w-full h-full"
                      data-ai-hint={placeholder.imageHint}
                    />
                  </div>
                )}
                <div className="md:col-span-2">
                  <CardContent className="p-6 flex flex-col justify-between h-full">
                    <div>
                      <p className="text-sm font-semibold text-primary">{event.date}</p>
                      <h3 className="text-xl font-bold mt-2">{event.title}</h3>
                      <p className="text-muted-foreground mt-2">{event.description}</p>
                    </div>
                    <div className="mt-4 flex justify-between items-center">
                      <span className="text-xs font-semibold bg-primary/10 text-primary px-2 py-1 rounded-full">{event.type}</span>
                      <Button variant="outline" asChild>
                        <Link href="#contact">Daftar Sekarang</Link>
                      </Button>
                    </div>
                  </CardContent>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
