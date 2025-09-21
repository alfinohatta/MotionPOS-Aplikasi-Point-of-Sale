import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { BarChart, Users, ShoppingCart, Bot, Zap, Package } from "lucide-react";

const services = [
  {
    icon: <Bot />,
    title: "AI Character Interaction",
    description: "Engage users with a 3D character that responds to POS operations in real-time, powered by AI."
  },
  {
    icon: <ShoppingCart />,
    title: "Streamlined Sales",
    description: "A fast and intuitive interface for recording purchases, calculating totals, and processing payments."
  },
  {
    icon: <Package />,
    title: "Inventory Management",
    description: "Keep track of your stock levels automatically with every sale and refund, preventing stockouts."
  },
  {
    icon: <BarChart />,
    title: "Advanced Reporting",
    description: "Generate insightful reports on sales trends, top products, and employee performance to make data-driven decisions."
  },
  {
    icon: <Users />,
    title: "Customer Management",
    description: "Build customer profiles, track purchase history, and implement loyalty programs to foster retention."
  },
  {
    icon: <Zap />,
    title: "Hardware Integration",
    description: "Seamlessly connect with receipt printers, barcode scanners, and credit card terminals."
  }
];

export default function ServicesSection() {
  return (
    <section id="services" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">Our Services</div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Everything You Need to Succeed</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              MotionPOS is a comprehensive suite of tools designed to elevate your business operations from end to end.
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-5xl gap-8 py-12 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <Card key={service.title} className="hover:shadow-lg transition-shadow duration-300">
              <CardHeader className="flex flex-col items-center text-center gap-4">
                <div className="bg-primary/20 text-primary p-4 rounded-full">
                  {React.cloneElement(service.icon, { className: "w-8 h-8" })}
                </div>
                <div className="grid gap-1">
                  <CardTitle>{service.title}</CardTitle>
                  <CardDescription>{service.description}</CardDescription>
                </div>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
