import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Users, Target, Eye, Zap } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';


const teamMembers = [
  { name: 'Alex Hudson', role: 'CEO & Visionaris' },
  { name: 'Ben Carter', role: 'Animator Karakter Utama' },
  { name: 'Chloe Davis', role: 'Insinyur Perangkat Lunak Utama' },
  { name: 'David Evans', role: 'Kepala Desain Interaksi' },
];

export default function AboutSection() {
  const teamImage = PlaceHolderImages.find(p => p.id === 'team_photo');

  return (
    <section id="about" className="w-full py-12 md:py-24 lg:py-32 bg-secondary/20">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">Tentang Kami</div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Para Inovator di Balik Gerakan</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              MotionPOS lahir dari sebuah pengamatan sederhana: transaksi ritel telah menjadi dingin dan robotik. Kami mengumpulkan tim yang terdiri dari para animator, insinyur, dan pakar ritel untuk menyuntikkan kembali kehidupan ke dalam proses pembayaran. Ini bukan hanya tentang perangkat lunak; ini tentang menciptakan momen kegembiraan dalam interaksi sehari-hari.
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-5xl items-center gap-6 py-12 lg:grid-cols-2 lg:gap-12">
          {teamImage && (
            <Image
              src={teamImage.imageUrl}
              alt={teamImage.description}
              width={800}
              height={600}
              className="mx-auto aspect-video overflow-hidden rounded-xl object-cover"
              data-ai-hint={teamImage.imageHint}
            />
          )}
          <div className="flex flex-col justify-center space-y-4">
            <ul className="grid gap-6">
              <li>
                <div className="grid gap-1">
                  <h3 className="text-xl font-bold flex items-center gap-2"><Eye className="text-primary"/>Visi Kami</h3>
                  <p className="text-muted-foreground">Menjadi standar industri baru di mana sistem point-of-sale bukan lagi sekadar alat, melainkan mitra interaktif dalam perdagangan yang memperkaya pengalaman pelanggan secara global.</p>
                </div>
              </li>
              <li>
                <div className="grid gap-1">
                  <h3 className="text-xl font-bold flex items-center gap-2"><Target className="text-primary"/>Misi Kami</h3>
                  <p className="text-muted-foreground">Memberdayakan bisnis dari semua skala dengan solusi POS yang intuitif, terjangkau, dan penuh kehidupan, yang menyederhanakan operasi dan meninggalkan kesan mendalam pada setiap pelanggan.</p>
                </div>
              </li>
              <li>
                <div className="grid gap-1">
                  <h3 className="text-xl font-bold flex items-center gap-2"><Zap className="text-primary"/>Nilai-nilai Kami</h3>
                  <p className="text-muted-foreground">Inovasi, Empati, dan Keunggulan. Kami merayakan kreativitas dalam teknologi, memprioritaskan kesuksesan klien, dan tanpa henti mengejar kualitas dalam setiap aspek pekerjaan kami.</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-12">
          <h3 className="text-3xl font-bold tracking-tighter text-center sm:text-4xl font-headline mb-8">Temui Tim Inti Kami</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member) => (
              <Card key={member.name} className="text-center border-0 shadow-none bg-transparent">
                <CardContent className="flex flex-col items-center gap-4 pt-6">
                   <Image
                      src={`https://picsum.photos/seed/${member.name}/100/100`}
                      alt={`Avatar of ${member.name}`}
                      width={100}
                      height={100}
                      className="rounded-full"
                      data-ai-hint="person portrait"
                    />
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
