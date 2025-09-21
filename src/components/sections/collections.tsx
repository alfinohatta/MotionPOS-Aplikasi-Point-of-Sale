import Image from 'next/image';
import { Card, CardContent } from "@/components/ui/card";
import { PlaceHolderImages } from '@/lib/placeholder-images';

const collections = [
  { id: 'collection_1', title: 'Boutique Retail', description: 'A sleek, modern POS terminal perfect for high-end fashion stores.' },
  { id: 'collection_2', title: 'Cafe & Bakery', description: 'A fast, tablet-based system to keep the line moving during the morning rush.' },
  { id: 'collection_3', title: 'Restaurant Dining', description: 'Handheld devices for tableside ordering and payment, improving efficiency.' },
  { id: 'collection_4', title: 'Grocery & Supermarket', description: 'Robust self-service kiosks that empower customers and reduce wait times.' },
];

export default function CollectionsSection() {
  return (
    <section id="collections" className="w-full py-12 md:py-24 lg:py-32 bg-secondary/20">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">Collections</div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Tailored for Your Business</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Explore our versatile POS setups, designed to integrate perfectly into any business environment. From chic boutiques to bustling cafes, MotionPOS adapts to your needs.
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6 lg:gap-8 py-12">
          {collections.map((item) => {
            const imageData = PlaceHolderImages.find(img => img.id === item.id);
            return (
              <Card key={item.id} className="overflow-hidden group">
                <CardContent className="p-0">
                  <div className="relative">
                    {imageData && (
                      <Image
                        src={imageData.imageUrl}
                        alt={item.title}
                        width={600}
                        height={400}
                        data-ai-hint={imageData.imageHint}
                        className="object-cover w-full h-64 transition-transform duration-300 ease-in-out group-hover:scale-105"
                      />
                    )}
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
