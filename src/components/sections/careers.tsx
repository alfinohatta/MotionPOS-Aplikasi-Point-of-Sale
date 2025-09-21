import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin, Briefcase } from "lucide-react";
import Link from "next/link";

const jobOpenings = [
  {
    title: "Insinyur Frontend Senior (React & Three.js)",
    location: "Jarak Jauh",
    department: "Teknik",
    description: "Jadilah arsitek pengalaman pengguna MotionPOS. Anda akan memimpin pengembangan fitur-fitur baru, mengoptimalkan kinerja rendering 3D, dan memastikan antarmuka kami seinovatif karakternya."
  },
  {
    title: "Animator 3D Teknis",
    location: "Jarak Jauh",
    department: "Kreatif",
    description: "Menjembatani seni dan kode. Anda akan bertanggung jawab untuk rigging, skinning, dan implementasi animasi karakter dalam lingkungan web real-time kami, memastikan mereka ekspresif dan berkinerja tinggi."
  },
  {
    title: "Insinyur Infrastruktur & DevOps",
    location: "New York, NY",
    department: "Teknik",
    description: "Bangun dan pelihara tulang punggung MotionPOS. Anda akan mengelola infrastruktur cloud kami, pipeline CI/CD, dan menjamin skalabilitas, keandalan, serta keamanan sistem untuk basis pengguna global kami."
  },
  {
    title: "Spesialis Kesuksesan Pelanggan",
    location: "Jarak Jauh",
    department: "Dukungan & Penjualan",
    description: "Jadilah advokat utama bagi klien kami. Anda akan melakukan orientasi untuk bisnis baru, memberikan dukungan proaktif, dan mengumpulkan umpan balik untuk membentuk masa depan produk kami."
  }
];

export default function CareersSection() {
  return (
    <section id="careers" className="w-full py-12 md:py-24 lg:py-32 bg-secondary/20">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">Karir</div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Bergabunglah dengan Kami Membentuk Masa Depan Ritel</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Kami adalah tim yang terdiri dari para pemimpi dan pembangun yang bersatu dalam sebuah misi. Jika Anda tertantang untuk memecahkan masalah kompleks dengan solusi kreatif dan ingin membuat dampak nyata, perjalanan Anda dimulai di sini.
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
