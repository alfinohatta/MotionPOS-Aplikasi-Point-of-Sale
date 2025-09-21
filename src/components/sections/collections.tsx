import Image from 'next/image';
import { Card, CardContent } from "@/components/ui/card";
import { PlaceHolderImages } from '@/lib/placeholder-images';

const collections = [
  { id: 'collection_1', title: 'Butik Fashion Modern', description: 'Ciptakan pengalaman belanja mewah dengan terminal minimalis dan karakter elegan yang mencerminkan merek premium Anda. Ideal untuk toko pakaian, perhiasan, dan aksesori kelas atas.' },
  { id: 'collection_2', title: 'Kafe & Kedai Kopi Sibuk', description: 'Percepat layanan selama jam sibuk dengan sistem berbasis tablet yang ringkas dan responsif. Karakter yang ceria akan menghibur pelanggan saat pesanan mereka sedang disiapkan.' },
  { id: 'collection_3', title: 'Restoran Fine Dining', description: 'Tingkatkan layanan di meja dengan perangkat genggam yang elegan untuk pemesanan dan pembayaran. Biarkan karakter kami menangani konfirmasi pembayaran sementara staf fokus pada keramahan.' },
  { id: 'collection_4', title: 'Toko Ritel & Swalayan', description: 'Berdayakan pelanggan dengan kios swalayan yang intuitif. Karakter pemandu kami membuat proses pembayaran mandiri menjadi lebih cepat, mudah, dan bebas dari kebingungan.' },
];

export default function CollectionsSection() {
  return (
    <section id="collections" className="w-full py-12 md:py-24 lg:py-32 bg-secondary/20">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">Kasus Penggunaan</div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Disesuaikan untuk Setiap Skenario Bisnis</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              MotionPOS bukan solusi satu ukuran untuk semua. Platform kami yang serbaguna dirancang untuk beradaptasi dengan lingkungan bisnis yang unik, meningkatkan fungsionalitas dan suasana, baik di butik mewah maupun kafe yang ramai.
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6 lg:gap-8 py-12">
          {collections.map((item) => {
            const placeholder = PlaceHolderImages.find(p => p.id === item.id);
            return (
              <Card key={item.id} className="overflow-hidden group">
                <CardContent className="p-0">
                  <div className="relative">
                    {placeholder && (
                        <Image
                          src={placeholder.imageUrl}
                          alt={placeholder.description}
                          width={600}
                          height={400}
                          className="w-full h-64 object-cover"
                          data-ai-hint={placeholder.imageHint}
                        />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                    <div className="absolute bottom-0 p-6">
                      <h3 className="text-2xl font-bold text-primary-foreground">{item.title}</h3>
                      <p className="text-sm text-primary-foreground/80 mt-1">{item.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
