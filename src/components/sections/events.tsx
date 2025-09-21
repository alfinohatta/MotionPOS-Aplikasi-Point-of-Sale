import Image from 'next/image';
import { Card, CardContent } from "@/components/ui/card";
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Link from 'next/link';

const events = [
  {
    id: "event_image_1",
    date: "October 26, 2024",
    title: "Webinar: The Future of Interactive Retail",
    description: "Join our CEO Alex Hudson for a deep dive into how AI and 3D are transforming the customer experience in-store and online.",
    type: "Webinar"
  },
  {
    id: "event_image_2",
    date: "November 12-14, 2024",
    title: "RetailTech Expo 2024",
    description: "Visit our booth (#345) at the year's biggest retail technology conference. See live demos and meet the team!",
    type: "Conference"
  }
];

export default function EventsSection() {
  return (
    <section id="events" className="w-full py-12 md:py-24 lg:py-32 bg-secondary/20">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">Events</div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Join Us</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Connect with us at upcoming industry events and webinars.
            </p>
          </div>
        </div>
        <div className="grid gap-8 max-w-4xl mx-auto py-12">
          {events.map((event) => {
            const imageData = PlaceHolderImages.find(img => img.id === event.id);
            return (
              <Card key={event.title} className="grid md:grid-cols-3 overflow-hidden shadow-md">
                {imageData && (
                  <div className="md:col-span-1">
                    <Image
                      src={imageData.imageUrl}
                      alt={event.title}
                      width={600}
                      height={400}
                      data-ai-hint={imageData.imageHint}
                      className="object-cover w-full h-full"
                    />
                  </div>
                )}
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
                        <Link href="#">Learn More</Link>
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
