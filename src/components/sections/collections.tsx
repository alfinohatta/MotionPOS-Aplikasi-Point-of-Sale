import { Card, CardContent } from "@/components/ui/card";
import CharacterViewer from "@/components/3d/character-viewer";

const collections = [
  { id: 'collection_1', title: 'The Modern Boutique', description: 'A minimalist setup with a crisp, high-definition display. Perfect for fashion and luxury brands where aesthetics are as important as the transaction itself.', animation: 'waving' },
  { id: 'collection_2', title: 'The Bustling Cafe', description: 'A compact, durable tablet-based system designed for speed and high-volume. Keep the queue moving and serve more customers with a smile, animated or otherwise.', animation: 'confirm' },
  { id: 'collection_3', title: 'The Gourmet Restaurant', description: 'An elegant, handheld solution for tableside ordering and payment. Enhance server mobility, reduce order errors, and turn tables faster during peak hours.', animation: 'thinking' },
  { id: 'collection_4', title: 'The Neighborhood Grocer', description: 'A user-friendly, robust self-service kiosk. Empower your customers with a quick and easy checkout process, freeing up staff to provide more personalized service elsewhere.', animation: 'idle' },
];

export default function CollectionsSection() {
  return (
    <section id="collections" className="w-full py-12 md:py-24 lg:py-32 bg-secondary/20">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">Use Cases</div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Designed for Every Countertop</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              MotionPOS is not a one-size-fits-all solution. We've crafted tailored experiences that seamlessly blend into your specific business environment. See how our versatile platform adapts to various retail and hospitality scenarios, enhancing both function and form.
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6 lg:gap-8 py-12">
          {collections.map((item) => {
            return (
              <Card key={item.id} className="overflow-hidden group">
                <CardContent className="p-0">
                  <div className="relative">
                    <div className="w-full h-64 bg-muted flex items-center justify-center">
                      <CharacterViewer animationName={item.animation} />
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                    <div className="absolute bottom-0 p-6">
                      <h3 className="text-2xl font-bold text-primary-foreground">{item.title}</h3>
                      <p className="text-sm text-primary-foreground/80 mt-1">{item.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
