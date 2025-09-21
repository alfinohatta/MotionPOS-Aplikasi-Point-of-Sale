import { Card, CardContent } from "@/components/ui/card";
import CharacterViewer from "@/components/3d/character-viewer";

const collections = [
  { id: 'collection_1', title: 'Butik Modern', description: 'Pengaturan minimalis dengan tampilan definisi tinggi yang jernih. Sempurna untuk merek fashion dan mewah di mana estetika sama pentingnya dengan transaksi itu sendiri.', animation: 'waving' },
  { id: 'collection_2', title: 'Kafe yang Ramai', description: 'Sistem berbasis tablet yang ringkas dan tahan lama yang dirancang untuk kecepatan dan volume tinggi. Jaga agar antrean tetap bergerak dan layani lebih banyak pelanggan dengan senyuman, baik animasi maupun tidak.', animation: 'confirm' },
  { id: 'collection_3', title: 'Restoran Gourmet', description: 'Solusi genggam yang elegan untuk pemesanan dan pembayaran di meja. Tingkatkan mobilitas server, kurangi kesalahan pesanan, dan putar meja lebih cepat selama jam sibuk.', animation: 'thinking' },
  { id: 'collection_4', title: 'Toko Kelontong Lingkungan', description: 'Kios swalayan yang ramah pengguna dan kuat. Berdayakan pelanggan Anda dengan proses pembayaran yang cepat dan mudah, membebaskan staf untuk memberikan layanan yang lebih personal di tempat lain.', animation: 'idle' },
];

export default function CollectionsSection() {
  return (
    <section id="collections" className="w-full py-12 md:py-24 lg:py-32 bg-secondary/20">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">Kasus Penggunaan</div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Dirancang untuk Setiap Meja Kasir</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              MotionPOS bukanlah solusi satu ukuran untuk semua. Kami telah menyusun pengalaman yang disesuaikan yang menyatu dengan mulus ke dalam lingkungan bisnis spesifik Anda. Lihat bagaimana platform serbaguna kami beradaptasi dengan berbagai skenario ritel dan perhotelan, meningkatkan fungsi dan bentuk.
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6 lg:gap-8 py-12">
          {collections.map((item) => {
            return (
              <Card key={item.id} className="overflow-hidden group">
                <CardContent className="p-0">
                  <div className="relative">
                    <div className="w-full h-64 bg-muted flex items-center justify-center">
                      <CharacterViewer animationName={item.animation} />
                    </div>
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
