import { Card, CardContent } from '@/components/ui/card';
import { Users, Target, Eye, Zap } from 'lucide-react';
import CharacterViewer from '@/components/3d/character-viewer';

const teamMembers = [
  { name: 'Alex Hudson', role: 'CEO & Visionary' },
  { name: 'Ben Carter', role: 'Lead Character Animator' },
  { name: 'Chloe Davis', role: 'Principal Software Engineer' },
  { name: 'David Evans', role: 'Head of Interaction Design' },
];

export default function AboutSection() {
  return (
    <section id="about" className="w-full py-12 md:py-24 lg:py-32 bg-secondary/20">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">About Us</div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">The People Behind the Motion</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              MotionPOS was born from a simple observation: retail transactions had become impersonal and robotic. We assembled a team of animators, engineers, and retail experts to bring a spark of life back to the checkout counter. Our journey is about more than just software; it's about creating moments of delight in everyday interactions.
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
                  <h3 className="text-xl font-bold flex items-center gap-2"><Eye className="text-primary"/>Our Vision</h3>
                  <p className="text-muted-foreground">To create a new industry standard where point-of-sale systems are not just tools, but engaging partners in commerce that enhance the customer experience globally.</p>
                </div>
              </li>
              <li>
                <div className="grid gap-1">
                  <h3 className="text-xl font-bold flex items-center gap-2"><Target className="text-primary"/>Our Mission</h3>
                  <p className="text-muted-foreground">To empower businesses of all sizes with an affordable, intuitive, and lively POS solution that streamlines operations and leaves a lasting positive impression on every customer.</p>
                </div>
              </li>
              <li>
                <div className="grid gap-1">
                  <h3 className="text-xl font-bold flex items-center gap-2"><Zap className="text-primary"/>Our Values</h3>
                  <p className="text-muted-foreground">We champion creativity in technology, prioritize the needs and success of our clients, and maintain a relentless pursuit of innovation and quality in every aspect of our work.</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-12">
          <h3 className="text-3xl font-bold tracking-tighter text-center sm:text-4xl font-headline mb-8">Meet the Core Team</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member) => (
              <Card key={member.name} className="text-center border-0 shadow-none bg-transparent">
                <CardContent className="flex flex-col items-center gap-4 pt-6">
                  <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center animate-float">
                    <Users className="w-12 h-12 text-muted-foreground" />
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
