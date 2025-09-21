import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin, Briefcase } from "lucide-react";
import Link from "next/link";

const jobOpenings = [
  {
    title: "Insinyur Frontend Senior (React)",
    location: "Jarak Jauh",
    department: "Teknik",
    description: "Arsitek pengalaman yang dihadapi pengguna dari MotionPOS. Anda akan memimpin dalam mengembangkan fitur-fitur baru, mengoptimalkan kinerja, dan memastikan UI kami sama menyenangkannya dengan karakter kami."
  },
  {
    title: "Animator 3D Teknis",
    location: "Jarak Jauh",
    department: "Kreatif",
    description: "Menjembatani kesenjangan antara seni dan kode. Anda akan bertanggung jawab untuk rigging, skinning, dan mengimplementasikan animasi karakter dalam lingkungan web real-time kami, memastikan mereka ekspresif dan berkinerja."
  },
  {
    title: "Insinyur DevOps & Infrastruktur",
    location: "New York, NY",
    department: "Teknik",
    description: "Bangun dan pelihara tulang punggung MotionPOS. Anda akan mengelola infrastruktur cloud kami, pipeline CI/CD, dan memastikan sistem kami dapat diskalakan, andal, dan aman untuk basis pengguna global."
  },
  {
    title: "Manajer Kesuksesan Pelanggan",
    location: "Jarak Jauh",
    department: "Penjualan & Dukungan",
    description: "Jadilah advokat utama bagi klien kami. Anda akan melakukan orientasi bisnis baru, memberikan dukungan proaktif, dan mengumpulkan umpan balik untuk membantu membentuk masa depan produk kami dan memastikan loyalitas pelanggan."
  }
];

export default function CareersSection() {
  return (
    <section id="careers" className="w-full py-12 md:py-24 lg:py-32 bg-secondary/20">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">Karir</div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Bangun Masa Depan Perdagangan Bersama Kami</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Kami adalah kumpulan para pemimpi dan pembangun yang disatukan oleh satu misi. Jika Anda terdorong oleh tantangan memecahkan masalah kompleks dengan solusi kreatif dan ingin memberikan dampak nyata pada bagaimana bisnis dan pelanggan berinteraksi, perjalanan Anda bisa dimulai di sini.
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto py-12">
          {jobOpenings.map((job) => (
            <Card key={job.title}>
              <CardHeader>
                <CardTitle>{job.title}</CardTitle>
                <CardDescription>{job.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-2 text-sm">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <MapPin className="h-4 w-4" />
                  <span>{job.location}</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Briefcase className="h-4 w-4" />
                  <span>{job.department}</span>
                </div>
              </CardContent>
              <CardFooter>
                <Button asChild variant="outline">
                  <Link href="#contact">Lamar Sekarang</Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
