import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "What specific hardware is compatible with MotionPOS?",
    answer: "MotionPOS is a web-based application and works on any device with a modern browser. For peripherals, it seamlessly integrates with most USB or Bluetooth receipt printers (like Star Micronics or Epson), barcode scanners (from brands like Zebra or Honeywell), and payment terminals that support web-based integrations, such as Stripe Terminal or Square Terminal."
  },
  {
    question: "Can I customize the character animations, not just the model?",
    answer: "Yes. Our Enterprise plan offers fully custom animation services. You can define specific gestures for events like large sales, refunds, or even specific items being scanned. We'll work with you to create a unique animation set that reflects your brand's personality."
  },
  {
    question: "How is our customer and sales data protected?",
    answer: "Data security is paramount. All data is encrypted in transit using TLS 1.3 and at rest with AES-256 encryption. Our infrastructure is PCI DSS compliant, and we never store raw credit card numbers on our servers. All payment processing is handled by certified payment gateways."
  },
  {
    question: "What does onboarding and support look like for a new customer?",
    answer: "Every new customer on our Pro and Enterprise plans receives a dedicated onboarding session to configure their system. Pro plan users get 24/7 email and chat support, while Enterprise users have a dedicated account manager and a direct support line with guaranteed response times."
  },
  {
    question: "How does the system decide which animation to play?",
    answer: "The system uses a simple but powerful rules engine. You can define triggers based on transaction types (sale, refund, void), payment status (success, failure), or even specific product SKUs. For example, a 'confirm' animation plays on a successful sale, while an 'error' animation plays on a failed payment. It’s all configurable to your needs."
  }
];

export default function FaqSection() {
  return (
    <section id="faq" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">FAQ</div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Your Questions, Answered</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              We've compiled answers to the most common questions we receive. If you don't find what you're looking for, please don't hesitate to reach out to our team directly.
            </p>
          </div>
        </div>
        <div className="max-w-3xl mx-auto py-12">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index + 1}`}>
                <AccordionTrigger className="text-lg text-left">{faq.question}</AccordionTrigger>
                <AccordionContent className="text-base text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
