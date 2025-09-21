import { Card, CardContent } from "@/components/ui/card";
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import CharacterViewer from "@/components/3d/character-viewer";

const events = [
  {
    id: "event_webinar_1",
    date: "October 26, 2024",
    title: "Webinar: The Psychology of Engaging Checkout",
    description: "Our Head of Interaction Design, David Evans, explores how micro-interactions and animated feedback can reduce friction and improve customer sentiment during the payment process.",
    type: "Online Webinar",
    animation: "thinking"
  },
  {
    id: "event_conference_1",
    date: "November 12-14, 2024",
    title: "Global RetailTech Expo 2024",
    description: "Visit MotionPOS at booth #345 for a hands-on demo. See our latest character interactions, hardware integrations, and meet the founders. Exclusive show discounts available!",
    type: "In-Person Conference",
    animation: "waving"
  }
];

export default function EventsSection() {
  return (
    <section id="events" className="w-full py-12 md:py-24 lg:py-32 bg-secondary/20">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">Events</div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Connect and Learn With Us</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              We're active in the retail and tech communities. Join our webinars to learn from our experts or meet us in person at major industry events to see MotionPOS in action.
            </p>
          </div>
        </div>
        <div className="grid gap-8 max-w-4xl mx-auto py-12">
          {events.map((event) => {
            return (
              <Card key={event.title} className="grid md:grid-cols-3 overflow-hidden shadow-md">
                  <div className="md:col-span-1 bg-muted flex items-center justify-center">
                    <CharacterViewer animationName={event.animation} />
                  </div>
                <div className="md:col-span-2">
                  <CardContent className="p-6 flex flex-col justify-between h-full">
                    <div>
                      <p className="text-sm font-semibold text-primary">{event.date}</p>
                      <h3 className="text-xl font-bold mt-2">{event.title}</h3>
                      <p className="text-muted-foreground mt-2">{event.description}</p>
                    </div>
                    <div className="mt-4 flex justify-between items-center">
                      <span className="text-xs font-semibold bg-primary/10 text-primary px-2 py-1 rounded-full">{event.type}</span>
                      <Button variant="outline" asChild>
                        <Link href="#contact">Register Now</Link>
                      </Button>
                    </div>
                  </CardContent>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
