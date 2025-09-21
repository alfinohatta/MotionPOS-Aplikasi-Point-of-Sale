import { Card, CardContent } from "@/components/ui/card";
import CharacterViewer from "@/components/3d/character-viewer";

const testimonials = [
  {
    id: 'testimonial_1',
    name: "Sarah L.",
    role: "Pemilik, Butik 'The Gilded Petal'",
    quote: "MotionPOS secara fundamental telah mengubah pengalaman pembayaran kami. Ini bukan lagi tugas, tetapi pembuka percakapan. Pelanggan benar-benar tersenyum melihat reaksi karakter. Ini adalah detail kecil yang berdampak besar pada suasana toko kami."
  },
  {
    id: 'testimonial_2',
    name: "Marco R.",
    role: "Manajer, Kopi 'Daily Grind'",
    quote: "Selama jam sibuk pagi, kecepatan dan semangat adalah segalanya. Sistem ini sangat cepat, dan animasi karakternya secara mengejutkan merupakan peningkat suasana hati yang efektif bagi staf saya dan pelanggan yang menunggu dalam antrean. Kami telah melihat peningkatan efisiensi yang jelas."
  },
  {
    id: 'testimonial_3',
    name: "Jordan T.",
    role: "CEO, Toko Pop-up 'Innovate & Co'",
    quote: "Sebagai merek yang berorientasi pada teknologi, alat kami perlu mencerminkan identitas kami. MotionPOS ramping, modern, dan interaksi animasinya benar-benar mengesankan tanpa mengganggu. Rasanya seperti kami menggunakan teknologi dari masa depan, dan klien kami menyadarinya."
  }
];

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="w-full py-12 md:py-24 lg:py-32 bg-secondary/20">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">Testimonial</div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Dari Mitra Kami di Ritel</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Kami bangga dapat bermitra dengan bisnis dari semua ukuran. Tapi jangan hanya percaya kata-kata kami—inilah yang dikatakan klien kami tentang pengalaman mereka dengan MotionPOS.
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto py-12">
          {testimonials.map((testimonial) => {
            return (
              <Card key={testimonial.name} className="flex flex-col justify-between shadow-lg">
                <CardContent className="p-6">
                  <blockquote className="text-lg italic text-muted-foreground">"{testimonial.quote}"</blockquote>
                </CardContent>
                <div className="bg-muted/50 p-6 flex items-center gap-4 rounded-b-lg">
                    <div className="w-16 h-16 bg-muted rounded-full overflow-hidden">
                        <CharacterViewer animationName="waving" />
                    </div>
                  <div>
                    <p className="font-semibold">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
