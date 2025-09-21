import { Handshake } from "lucide-react";

const partners = [
  "Stripe",
  "PayPal",
  "Shopify",
  "QuickBooks",
  "Mailchimp",
  "Xero",
  "Google",
  "Square"
];

export default function PartnersSection() {
  return (
    <section id="partners" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">Integrations</div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Connect Your Entire Workflow</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              MotionPOS is built to be the hub of your retail operation, not another silo. We integrate seamlessly with the leading payment processors, e-commerce platforms, and accounting software you already depend on to run your business efficiently.
            </p>
          </div>
        </div>
        <div className="py-12">
          <div className="relative">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center">
              {partners.map((partner) => (
                <div key={partner} className="flex justify-center">
                  <span className="text-2xl font-semibold text-muted-foreground grayscale hover:grayscale-0 hover:text-foreground transition-all">
                    {partner}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
