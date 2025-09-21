import { Handshake } from "lucide-react";

const partners = [
  "Stripe",
  "PayPal",
  "Shopify",
  "QuickBooks",
  "Mailchimp",
  "Xero",
  "WooCommerce",
  "Square"
];

export default function PartnersSection() {
  return (
    <section id="partners" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">Integrasi</div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Terhubung dengan Ekosistem Anda</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              MotionPOS dirancang sebagai pusat operasi ritel Anda, bukan sebagai sistem yang terisolasi. Kami terintegrasi secara mulus dengan pemroses pembayaran, platform e-commerce, dan perangkat lunak akuntansi terkemuka yang sudah Anda gunakan untuk menjalankan bisnis secara efisien.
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
