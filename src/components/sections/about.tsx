import { Card, CardContent } from '@/components/ui/card';
import { Users, Target, Eye, Zap } from 'lucide-react';
import CharacterViewer from '@/components/3d/character-viewer';

const teamMembers = [
  { name: 'Alex Hudson', role: 'CEO & Visioner' },
  { name: 'Ben Carter', role: 'Animator Karakter Utama' },
  { name: 'Chloe Davis', role: 'Insinyur Perangkat Lunak Prinsipal' },
  { name: 'David Evans', role: 'Kepala Desain Interaksi' },
];

export default function AboutSection() {
  return (
    <section id="about" className="w-full py-12 md:py-24 lg:py-32 bg-secondary/20">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">Tentang Kami</div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Orang-orang di Balik Gerakan</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              MotionPOS lahir dari pengamatan sederhana: transaksi ritel telah menjadi tidak personal dan robotik. Kami mengumpulkan tim animator, insinyur, dan pakar ritel untuk menghidupkan kembali percikan kehidupan di konter pembayaran. Perjalanan kami lebih dari sekadar perangkat lunak; ini tentang menciptakan momen kegembiraan dalam interaksi sehari-hari.
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-5xl items-center gap-6 py-12 lg:grid-cols-2 lg:gap-12">
          <div className="w-full h-64 md:h-96 bg-muted rounded-xl perspective-1000">
            <CharacterViewer animationName="thinking" />
          </div>
          <div className="flex flex-col justify-center space-y-4">
            <ul className="grid gap-6">
              <li>
                <div className="grid gap-1">
                  <h3 className="text-xl font-bold flex items-center gap-2"><Eye className="text-primary"/>Visi Kami</h3>
                  <p className="text-muted-foreground">Untuk menciptakan standar industri baru di mana sistem point-of-sale bukan hanya alat, tetapi mitra yang menarik dalam perdagangan yang meningkatkan pengalaman pelanggan secara global.</p>
                </div>
              </li>
              <li>
                <div className="grid gap-1">
                  <h3 className="text-xl font-bold flex items-center gap-2"><Target className="text-primary"/>Misi Kami</h3>
                  <p className="text-muted-foreground">Untuk memberdayakan bisnis dari semua ukuran dengan solusi POS yang terjangkau, intuitif, dan hidup yang menyederhanakan operasi dan meninggalkan kesan positif yang langgeng pada setiap pelanggan.</p>
                </div>
              </li>
              <li>
                <div className="grid gap-1">
                  <h3 className="text-xl font-bold flex items-center gap-2"><Zap className="text-primary"/>Nilai-nilai Kami</h3>
                  <p className="text-muted-foreground">Kami memperjuangkan kreativitas dalam teknologi, memprioritaskan kebutuhan dan kesuksesan klien kami, dan mempertahankan pengejaran inovasi dan kualitas tanpa henti dalam setiap aspek pekerjaan kami.</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-12">
          <h3 className="text-3xl font-bold tracking-tighter text-center sm:text-4xl font-headline mb-8">Temui Tim Inti</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member) => (
              <Card key={member.name} className="text-center border-0 shadow-none bg-transparent">
                <CardContent className="flex flex-col items-center gap-4 pt-6">
                  <div className="w-24 h-32 bg-muted rounded-full flex items-center justify-center animate-float">
                    <CharacterViewer animationName="idle" />
                  </div>
                  <div>
                    <p className="text-lg font-semibold">{member.name}</p>
                    <p className="text-sm text-primary">{member.role}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
