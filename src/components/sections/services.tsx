import React from 'react';
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { BarChart, Users, ShoppingCart, Package, CreditCard, Bot } from "lucide-react";

const services = [
  {
    icon: <ShoppingCart />,
    title: "Intuitive Sales Interface",
    description: "Process transactions with lightning speed. Our clean, user-friendly design minimizes training time and reduces errors at the counter."
  },
  {
    icon: <Package />,
    title: "Real-Time Inventory Sync",
    description: "Never sell an out-of-stock item again. Your inventory levels are automatically updated across all channels with every single sale and return."
  },
  {
    icon: <BarChart />,
    title: "Actionable Analytics",
    description: "Go beyond basic sales numbers. Identify your best-selling products, busiest hours, and top-performing staff to make smarter business decisions."
  },
  {
    icon: <Users />,
    title: "Integrated Customer CRM",
    description: "Build lasting relationships. Track customer purchase history, manage contact information, and implement targeted loyalty programs with ease."
  },
  {
    icon: <CreditCard />,
    title: "Flexible Payment Processing",
    description: "Accept all major credit cards, mobile payments, and gift cards through our secure and reliable payment gateway integrations."
  },
  {
    icon: <Bot />,
    title: "Engaging Character Interaction",
    description: "The heart of MotionPOS. A friendly animated character provides delightful feedback for sales, errors, and confirmations, making checkout fun."
  }
];

export default function ServicesSection() {
  return (
    <section id="services" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6 perspective-1000">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">Features</div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">A Smarter, More Personal POS</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              MotionPOS is more than just a cash register. It's a powerful, all-in-one platform designed to streamline your operations, engage your customers, and provide the insights you need to grow your business from the ground up.
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-5xl gap-8 py-12 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <Card key={service.title} className="card-3d bg-secondary/20 border-primary/20 hover:border-primary transition-all duration-300">
              <CardHeader className="flex flex-col items-center text-center gap-4">
                <div className="bg-primary/20 text-primary p-4 rounded-full animate-float">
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
