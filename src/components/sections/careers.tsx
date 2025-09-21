import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin, Briefcase } from "lucide-react";
import Link from "next/link";

const jobOpenings = [
  {
    title: "Senior Frontend Engineer (React)",
    location: "Remote",
    department: "Engineering",
    description: "Architect the user-facing experience of MotionPOS. You will take the lead on developing new features, optimizing performance, and ensuring our UI is as delightful as our characters."
  },
  {
    title: "Technical 3D Animator",
    location: "Remote",
    department: "Creative",
    description: "Bridge the gap between art and code. You'll be responsible for rigging, skinning, and implementing character animations within our real-time web environment, ensuring they are expressive and performant."
  },
  {
    title: "DevOps & Infrastructure Engineer",
    location: "New York, NY",
    department: "Engineering",
    description: "Build and maintain the backbone of MotionPOS. You will manage our cloud infrastructure, CI/CD pipelines, and ensure our systems are scalable, reliable, and secure for a global user base."
  },
  {
    title: "Customer Success Manager",
    location: "Remote",
    department: "Sales & Support",
    description: "Be the primary advocate for our clients. You'll onboard new businesses, provide proactive support, and gather feedback to help shape the future of our product and ensure customer loyalty."
  }
];

export default function CareersSection() {
  return (
    <section id="careers" className="w-full py-12 md:py-24 lg:py-32 bg-secondary/20">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">Careers</div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Build the Future of Commerce With Us</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              We are a collective of dreamers and builders united by a single mission. If you're driven by the challenge of solving complex problems with creative solutions and want to make a tangible impact on how businesses and customers interact, your journey could start here.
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
                  <Link href="#contact">Apply Now</Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
