import { Card, CardContent } from "@/components/ui/card";
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import CharacterViewer from "@/components/3d/character-viewer";

const events = [
  {
    id: "event_webinar_1",
    date: "26 Oktober 2024",
    title: "Webinar: Psikologi Pembayaran yang Menarik",
    description: "Kepala Desain Interaksi kami, David Evans, mengeksplorasi bagaimana interaksi mikro dan umpan balik animasi dapat mengurangi gesekan dan meningkatkan sentimen pelanggan selama proses pembayaran.",
    type: "Webinar Online",
    animation: "thinking"
  },
  {
    id: "event_conference_1",
    date: "12-14 November 2024",
    title: "Pameran Global RetailTech 2024",
    description: "Kunjungi MotionPOS di stan #345 untuk demo langsung. Lihat interaksi karakter terbaru kami, integrasi perangkat keras, dan temui para pendiri. Diskon pameran eksklusif tersedia!",
    type: "Konferensi Tatap Muka",
    animation: "waving"
  }
];

export default function EventsSection() {
  return (
    <section id="events" className="w-full py-12 md:py-24 lg:py-32 bg-secondary/20">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">Acara</div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Terhubung dan Belajar Bersama Kami</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Kami aktif di komunitas ritel dan teknologi. Ikuti webinar kami untuk belajar dari para ahli kami atau temui kami secara langsung di acara industri besar untuk melihat MotionPOS beraksi.
            </p>
          </div>
        </div>
        <div className="grid gap-8 max-w-4xl mx-auto py-12">
          {events.map((event) => {
            return (
              <Card key={event.title} className="grid md:grid-cols-3 overflow-hidden shadow-md">
                  <div className="md:col-span-1 bg-muted flex items-center justify-center">
                    <CharacterViewer animationName={event.animation} />
                  </div>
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
