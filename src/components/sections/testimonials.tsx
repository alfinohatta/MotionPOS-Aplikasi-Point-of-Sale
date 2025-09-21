import Image from 'next/image';
import { Card, CardContent } from "@/components/ui/card";
import { PlaceHolderImages } from '@/lib/placeholder-images';

const testimonials = [
  {
    id: 'testimonial_avatar_1',
    name: "Sarah L.",
    role: "Boutique Owner",
    quote: "MotionPOS has been a game-changer. The checkout process is so much more fun for our staff, and customers love the interactive character. It's the little details that make a big difference!"
  },
  {
    id: 'testimonial_avatar_2',
    name: "Marco R.",
    role: "Cafe Manager",
    quote: "We've seen a noticeable increase in speed and efficiency since switching. The interface is incredibly intuitive, and the character animations are a surprisingly effective mood-booster during busy shifts."
  },
  {
    id: 'testimonial_avatar_3',
    name: "Jordan T.",
    role: "Startup CEO",
    quote: "As a tech company, we appreciate innovation. MotionPOS delivers. It's powerful, sleek, and the AI-driven animations are genuinely impressive. It feels like the future of retail tech."
  }
];

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="w-full py-12 md:py-24 lg:py-32 bg-secondary/20">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">Testimonials</div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Loved by Businesses Everywhere</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Don't just take our word for it. Here's what our customers have to say about their experience with MotionPOS.
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto py-12">
          {testimonials.map((testimonial) => {
            const imageData = PlaceHolderImages.find(img => img.id === testimonial.id);
            return (
              <Card key={testimonial.name} className="flex flex-col justify-between shadow-lg">
                <CardContent className="p-6">
                  <blockquote className="text-lg italic text-muted-foreground">"{testimonial.quote}"</blockquote>
                </CardContent>
                <div className="bg-muted/50 p-6 flex items-center gap-4 rounded-b-lg">
                  {imageData && (
                    <Image
                      src={imageData.imageUrl}
                      alt={testimonial.name}
                      width={50}
                      height={50}
                      data-ai-hint={imageData.imageHint}
                      className="rounded-full"
                    />
                  )}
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
