'use client';

import { useState } from 'react';
import CharacterViewer from '@/components/3d/character-viewer';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardContent, CardTitle } from '@/components/ui/card';
import { selectAnimation } from '@/ai/flows/dynamically-select-animation';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';
import Link from 'next/link';

const posOperations = [
  { label: 'Process Sale', description: 'Customer is paying for items at the checkout.', animation: 'paymentReceived' },
  { label: 'Give Refund', description: 'A customer is returning an item and needs a refund.', animation: 'processing' },
  { label: 'Payment Failed', description: 'The customer\'s credit card was declined.', animation: 'error' },
  { label: 'Confirm Order', description: 'The customer has confirmed their order details.', animation: 'confirm' },
];

export default function HomeSection() {
  const [animation, setAnimation] = useState('idle');
  const [isLoading, setIsLoading] = useState<string | null>(null);
  const { toast } = useToast();

  const handleOperation = async (label: string, description: string) => {
    setIsLoading(label);
    try {
      const result = await selectAnimation({ posOperationDescription: description });
      if (result?.animationName) {
        setAnimation(result.animationName);
      } else {
        throw new Error('AI did not return a valid animation name.');
      }
    } catch (error) {
      console.error('Error selecting animation:', error);
      toast({
        title: 'Animation Error',
        description: 'Could not get animation from AI. Playing a default animation.',
        variant: 'destructive',
      });
      // Fallback animation on error
      const fallbackAnim = posOperations.find(op => op.label === label)?.animation || 'error';
      setAnimation(fallbackAnim);
    } finally {
      setIsLoading(null);
    }
  };

  return (
    <section id="home" className="w-full pt-12 md:pt-24 lg:pt-32 border-b">
      <div className="container px-4 md:px-6">
        <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 xl:gap-16 items-center">
          <div className="flex flex-col justify-center space-y-4">
            <div className="space-y-4">
              <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none font-headline text-balance">
                The Future of Retail is in Motion
              </h1>
              <p className="max-w-[600px] text-muted-foreground md:text-xl text-balance">
                MotionPOS brings your point-of-sale to life with dynamic 3D characters that react to every transaction, creating a more engaging experience for your staff and customers.
              </p>
            </div>
            <div className="w-full max-w-md">
              <Card className="shadow-lg backdrop-blur-sm bg-card/80">
                <CardHeader>
                    <CardTitle>Try Our AI Animation Selector</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">Click an action to see our AI dynamically select an animation for the character.</p>
                  <div className="grid grid-cols-2 gap-4">
                    {posOperations.map((op) => (
                      <Button 
                        key={op.label} 
                        onClick={() => handleOperation(op.label, op.description)} 
                        disabled={!!isLoading}
                        variant="secondary"
                      >
                        {isLoading === op.label ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                        {op.label}
                      </Button>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
             <div className="flex flex-col sm:flex-row gap-4 mt-4">
              <Button size="lg" asChild>
                <Link href="#pricing">See Pricing</Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="#contact">Request a Demo</Link>
              </Button>
            </div>
          </div>
          <div className="relative w-full min-h-[300px] h-[60vh] lg:h-[70vh]">
            <CharacterViewer animationName={animation} />
            {isLoading && (
              <div className="absolute inset-0 flex items-center justify-center bg-background/30 backdrop-blur-sm rounded-lg">
                <Loader2 className="h-10 w-10 animate-spin text-primary" />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
