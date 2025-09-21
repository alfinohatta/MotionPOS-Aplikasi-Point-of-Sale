import { Card, CardContent } from "@/components/ui/card";
import { Users } from 'lucide-react';

const testimonials = [
  {
    id: 'testimonial_1',
    name: "Sarah L.",
    role: "Owner, 'The Gilded Petal' Boutique",
    quote: "MotionPOS has fundamentally changed our checkout experience. It's no longer a chore, but a conversation starter. Customers genuinely smile at the character's reactions. It’s a small detail that has had a huge impact on our store's atmosphere."
  },
  {
    id: 'testimonial_2',
    name: "Marco R.",
    role: "Manager, 'Daily Grind' Coffee",
    quote: "During the morning rush, speed and morale are everything. The system is incredibly fast, and the character animations are a surprisingly effective mood-booster for both my staff and the customers waiting in line. We've seen a clear uptick in efficiency."
  },
  {
    id: 'testimonial_3',
    name: "Jordan T.",
    role: "CEO, 'Innovate & Co' Pop-up Shop",
    quote: "As a tech-forward brand, our tools need to reflect our identity. MotionPOS is sleek, modern, and the animated interactions are genuinely impressive without being distracting. It feels like we're using technology from the future, and our clients notice."
  }
];

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="w-full py-12 md:py-24 lg:py-32 bg-secondary/20">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">Testimonials</div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">From Our Partners in Retail</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              We're proud to partner with businesses of all sizes. But don't just take our word for it—here’s what our clients have to say about their experience with MotionPOS.
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto py-12">
          {testimonials.map((testimonial) => {
            return (
              <Card key={testimonial.name} className="flex flex-col justify-between shadow-lg">
                <CardContent className="p-6">
                  <blockquote className="text-lg italic text-muted-foreground">"{testimonial.quote}"</blockquote>
                </CardContent>
                <div className="bg-muted/50 p-6 flex items-center gap-4 rounded-b-lg">
                    <div className="w-12 h-12 bg-muted rounded-full flex items-center justify-center">
                        <Users className="w-6 h-6 text-muted-foreground" />
                    </div>
                  <div>
                    <p className="font-semibold">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
