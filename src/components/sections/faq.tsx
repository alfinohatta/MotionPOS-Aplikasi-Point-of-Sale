import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "What kind of hardware do I need for MotionPOS?",
    answer: "MotionPOS is a web-based application that runs on any modern device with a web browser, including desktops, laptops, tablets, and smartphones. For a full retail setup, you can connect standard receipt printers, barcode scanners, and card readers that are compatible with your device."
  },
  {
    question: "Can I customize the 3D character?",
    answer: "Yes! Our Enterprise plan includes options for custom character design and branding to perfectly match your company's identity. Our Pro plan gives you access to a library of pre-made characters to choose from."
  },
  {
    question: "Is my data secure?",
    answer: "Absolutely. We use industry-standard encryption for all data in transit and at rest. We are fully compliant with PCI standards for payment processing, ensuring your and your customers' data is always protected."
  },
  {
    question: "Do you offer a free trial?",
    answer: "We don't offer a time-limited free trial, but we do offer a comprehensive live demo where our team can walk you through all the features and answer your specific questions. Our Starter plan is also a great, low-cost way to get started and see if MotionPOS is right for you."
  },
  {
    question: "How does the AI animation selection work?",
    answer: "Our proprietary AI model has been trained to understand the context of various point-of-sale operations. When an action is performed, like a successful payment or an error, the system sends a description to the AI, which instantly selects the most appropriate and engaging animation for the 3D character to perform."
  }
];

export default function FaqSection() {
  return (
    <section id="faq" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">FAQ</div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Frequently Asked Questions</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Have questions? We've got answers. If you can't find what you're looking for, feel free to contact us.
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
