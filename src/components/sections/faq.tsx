import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "Perangkat keras apa yang kompatibel dengan MotionPOS?",
    answer: "Sebagai aplikasi berbasis web, MotionPOS berjalan di perangkat apa pun dengan browser modern. Untuk periferal, ia terintegrasi dengan sebagian besar printer struk (seperti Star Micronics, Epson), pemindai barcode, dan laci kas, baik melalui koneksi USB maupun Bluetooth. Terminal pembayaran terintegrasi melalui mitra seperti Stripe dan Square."
  },
  {
    question: "Bisakah saya menyesuaikan animasi selain model karakternya?",
    answer: "Tentu saja. Paket Enterprise kami mencakup layanan animasi kustom penuh. Anda dapat menentukan gerakan unik untuk berbagai peristiwa—seperti penjualan besar, pengembalian dana, atau bahkan saat item tertentu dipindai—untuk mencerminkan kepribadian merek Anda secara sempurna."
  },
  {
    question: "Bagaimana keamanan data pelanggan dan penjualan saya dijamin?",
    answer: "Keamanan adalah prioritas utama kami. Semua data dienkripsi saat transit (TLS 1.3) dan saat disimpan (AES-256). Infrastruktur kami mematuhi standar PCI DSS, dan kami tidak pernah menyimpan data kartu kredit mentah. Seluruh pemrosesan pembayaran ditangani oleh gateway yang bersertifikat."
  },
  {
    question: "Seperti apa proses orientasi dan dukungan untuk pelanggan baru?",
    answer: "Setiap pelanggan paket Pro dan Enterprise mendapatkan sesi orientasi personal untuk mengonfigurasi sistem sesuai kebutuhan mereka. Pengguna Pro mendapatkan dukungan prioritas 24/7 melalui email dan obrolan, sementara pengguna Enterprise memiliki manajer akun khusus dan SLA untuk waktu respons yang terjamin."
  },
  {
    question: "Bagaimana sistem memutuskan animasi mana yang akan ditampilkan?",
    answer: "Sistem ini menggunakan mesin aturan AI yang cerdas. Anda dapat menetapkan pemicu berdasarkan jenis transaksi (penjualan, pengembalian), status pembayaran (berhasil, gagal), atau bahkan SKU produk. AI kami kemudian memilih animasi yang paling sesuai secara kontekstual dari perpustakaan Anda untuk ditampilkan."
  }
];

export default function FaqSection() {
  return (
    <section id="faq" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">FAQ</div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Pertanyaan yang Sering Diajukan</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Kami telah menyusun jawaban untuk pertanyaan paling umum. Jika Anda tidak menemukan yang Anda cari, jangan ragu untuk menghubungi tim kami untuk mendapatkan klarifikasi lebih lanjut.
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
