import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, Target, Eye, Zap } from 'lucide-react';

const teamMembers = [
  { name: 'Alex Hudson', role: 'CEO & Founder', avatar: 'https://picsum.photos/seed/201/100/100' },
  { name: 'Ben Carter', role: 'Lead 3D Artist', avatar: 'https://picsum.photos/seed/202/100/100' },
  { name: 'Chloe Davis', role: 'Head of Engineering', avatar: 'https://picsum.photos/seed/203/100/100' },
  { name: 'David Evans', role: 'AI Specialist', avatar: 'https://picsum.photos/seed/204/100/100' },
];

export default function AboutSection() {
  return (
    <section id="about" className="w-full py-12 md:py-24 lg:py-32 bg-secondary/20">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">About Us</div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Redefining Customer Interaction</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              At MotionPOS, we believe the future of retail is not just about transactions, but about interactions. We were founded on the idea that technology can bring a human touch to digital processes, making every sale a memorable and positive experience.
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-5xl items-center gap-6 py-12 lg:grid-cols-2 lg:gap-12">
          <Image
            src="https://picsum.photos/seed/101/800/600"
            width="800"
            height="600"
            alt="Our Team"
            data-ai-hint="team office"
            className="mx-auto aspect-video overflow-hidden rounded-xl object-cover object-center sm:w-full lg:order-last"
          />
          <div className="flex flex-col justify-center space-y-4">
            <ul className="grid gap-6">
              <li>
                <div className="grid gap-1">
                  <h3 className="text-xl font-bold flex items-center gap-2"><Eye className="text-primary"/>Our Vision</h3>
                  <p className="text-muted-foreground">To become the global standard for interactive and engaging point-of-sale solutions.</p>
                </div>
              </li>
              <li>
                <div className="grid gap-1">
                  <h3 className="text-xl font-bold flex items-center gap-2"><Target className="text-primary"/>Our Mission</h3>
                  <p className="text-muted-foreground">To empower businesses with cutting-edge 3D and AI technology that streamlines sales and delights customers.</p>
                </div>
              </li>
              <li>
                <div className="grid gap-1">
                  <h3 className="text-xl font-bold flex items-center gap-2"><Zap className="text-primary"/>Our Values</h3>
                  <p className="text-muted-foreground">Innovation, Customer-Centricity, and a Passion for Creative Technology.</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-12">
          <h3 className="text-3xl font-bold tracking-tighter text-center sm:text-4xl font-headline mb-8">Meet the Innovators</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member) => (
              <Card key={member.name} className="text-center border-0 shadow-none bg-transparent">
                <CardContent className="flex flex-col items-center gap-4 pt-6">
                  <Image src={member.avatar} alt={member.name} width={100} height={100} className="rounded-full" data-ai-hint="person portrait" />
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
