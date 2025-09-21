import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin, Briefcase } from "lucide-react";
import Link from "next/link";

const jobOpenings = [
  {
    title: "Senior React Developer",
    location: "Remote",
    department: "Engineering",
    description: "We're looking for an experienced React developer to help build the future of our interactive UI and push the boundaries of web technology."
  },
  {
    title: "3D Generalist / Animator",
    location: "Remote",
    department: "Creative",
    description: "A creative professional skilled in 3D modeling, texturing, and animation to expand our library of characters and interactive assets."
  },
  {
    title: "AI/ML Engineer",
    location: "New York, NY",
    department: "AI Research",
    description: "Join our AI team to improve and innovate on the models that power our character's dynamic interactions and behaviors."
  },
  {
    title: "Product Marketing Manager",
    location: "Remote",
    department: "Marketing",
    description: "Tell the story of MotionPOS to the world. We're seeking a passionate marketer to drive our go-to-market strategy."
  }
];

export default function CareersSection() {
  return (
    <section id="careers" className="w-full py-12 md:py-24 lg:py-32 bg-secondary/20">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">Careers</div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Join Our Mission</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              We're a passionate team of innovators, creators, and problem-solvers. If you're excited about shaping the future of retail technology, we'd love to hear from you.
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
                  <Link href="#">Apply Now</Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
