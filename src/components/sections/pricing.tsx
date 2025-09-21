import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Check } from "lucide-react";
import Link from "next/link";

const pricingTiers = [
  {
    name: "Starter",
    price: "$49",
    period: "/month",
    description: "Perfect for new businesses or single-location shops getting started.",
    features: [
      "1 Register License",
      "Core POS Features",
      "Standard Character Animations",
      "Sales Analytics Dashboard",
      "Community & Email Support"
    ],
    isPopular: false,
  },
  {
    name: "Pro",
    price: "$99",
    period: "/month",
    description: "The complete solution for growing businesses that need more power.",
    features: [
      "Up to 3 Registers",
      "Everything in Starter, plus:",
      "Advanced Inventory Management",
      "Customer Loyalty Tools",
      "Priority Email & Chat Support"
    ],
    isPopular: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    description: "Tailor-made for multi-location businesses and franchises.",
    features: [
      "Unlimited Registers & Locations",
      "Everything in Pro, plus:",
      "Custom Character & Animation Design",
      "Full API Access & Custom Integrations",
      "Dedicated Account Manager & SLA"
    ],
    isPopular: false,
  }
];

export default function PricingSection() {
  return (
    <section id="pricing" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">Pricing</div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Find the Perfect Fit for Your Business</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              We offer simple, transparent pricing that scales with you. Choose the plan that meets your needs today, and know that we'll be here to support you as you grow. No hidden fees, no long-term contracts.
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto py-12">
          {pricingTiers.map((tier) => (
            <Card key={tier.name} className={`flex flex-col ${tier.isPopular ? 'border-primary ring-2 ring-primary shadow-2xl' : ''}`}>
              {tier.isPopular && (
                <div className="bg-primary text-primary-foreground text-center py-1.5 text-sm font-semibold rounded-t-lg">Most Popular</div>
              )}
              <CardHeader className="items-center text-center">
                <CardTitle className="text-2xl font-headline">{tier.name}</CardTitle>
                <div className="flex items-baseline">
                    <span className="text-4xl font-bold">{tier.price}</span>
                    {tier.period && <span className="text-muted-foreground">{tier.period}</span>}
                </div>
                <CardDescription>{tier.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                <ul className="space-y-3">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2">
                      <Check className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button asChild className="w-full" variant={tier.isPopular ? "default" : "outline"}>
                  <Link href="#contact">{tier.name === "Enterprise" ? "Contact Sales" : "Get Started"}</Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
