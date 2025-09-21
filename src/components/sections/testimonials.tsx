import Image from 'next/image';
import { Card, CardContent } from "@/components/ui/card";
import { PlaceHolderImages } from '@/lib/placeholder-images';


const testimonials = [
  {
    id: 'testimonial_1',
    name: "Clara S.",
    role: "Pemilik, Butik 'Éclat'",
    quote: "MotionPOS telah mengubah cara kami berinteraksi dengan pelanggan. Proses pembayaran bukan lagi sekadar transaksi, melainkan sebuah pertunjukan kecil. Anak-anak menyukainya, dan orang tua menghargai sentuhan modern ini. Suasana toko kami menjadi jauh lebih hidup.",
    avatarId: 'testimonial_avatar_1',
  },
  {
    id: 'testimonial_2',
    name: "Budi P.",
    role: "Manajer Operasional, 'Kopi Pagi'",
    quote: "Di jam-jam puncak, setiap detik berharga. Sistem MotionPOS luar biasa cepat, dan yang mengejutkan, antarmuka yang bersih menjadi pendorong semangat bagi barista dan pelanggan yang antre. Efisiensi kami meningkat, begitu juga dengan ulasan positif pelanggan.",
    avatarId: 'testimonial_avatar_2',
  },
  {
    id: 'testimonial_3',
    name: "Rian T.",
    role: "Pendiri, 'Gizmotech'",
    quote: "Sebagai merek yang berfokus pada inovasi, alat yang kami gunakan harus mencerminkan identitas kami. MotionPOS ramping, modern, dan sangat mengesankan tanpa berlebihan. Rasanya kami menggunakan teknologi dari masa depan, dan pelanggan kami menyadarinya.",
    avatarId: 'testimonial_avatar_3',
  }
];

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="w-full py-12 md:py-24 lg:py-32 bg-secondary/20">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">Testimonial</div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Apa Kata Mitra Ritel Kami</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Kami bangga menjadi mitra pertumbuhan bisnis dari berbagai skala. Jangan hanya percaya kata-kata kami—simak apa yang dikatakan klien kami tentang dampak MotionPOS terhadap operasi dan pengalaman pelanggan mereka.
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto py-12">
          {testimonials.map((testimonial) => {
            const placeholder = PlaceHolderImages.find(p => p.id === testimonial.avatarId);
            return (
              <Card key={testimonial.name} className="flex flex-col justify-between shadow-lg">
                <CardContent className="p-6">
                  <blockquote className="text-lg italic text-muted-foreground">"{testimonial.quote}"</blockquote>
                </CardContent>
                <div className="bg-muted/50 p-6 flex items-center gap-4 rounded-b-lg">
                    {placeholder && (
                      <Image
                        src={placeholder.imageUrl}
                        alt={`Avatar of ${testimonial.name}`}
                        width={64}
                        height={64}
                        className="w-16 h-16 rounded-full object-cover"
                        data-ai-hint={placeholder.imageHint}
                      />
                    )}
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
