import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "Perangkat keras spesifik apa yang kompatibel dengan MotionPOS?",
    answer: "MotionPOS adalah aplikasi berbasis web dan berfungsi di perangkat apa pun dengan browser modern. Untuk periferal, ia terintegrasi dengan mulus dengan sebagian besar printer tanda terima USB atau Bluetooth (seperti Star Micronics atau Epson), pemindai barcode (dari merek seperti Zebra atau Honeywell), dan terminal pembayaran yang mendukung integrasi berbasis web, seperti Stripe Terminal atau Square Terminal."
  },
  {
    question: "Bisakah saya menyesuaikan animasi karakter, bukan hanya modelnya?",
    answer: "Ya. Paket Enterprise kami menawarkan layanan animasi yang sepenuhnya kustom. Anda dapat menentukan gerakan spesifik untuk acara seperti penjualan besar, pengembalian uang, atau bahkan item tertentu yang dipindai. Kami akan bekerja sama dengan Anda untuk membuat set animasi unik yang mencerminkan kepribadian merek Anda."
  },
  {
    question: "Bagaimana data pelanggan dan penjualan kami dilindungi?",
    answer: "Keamanan data adalah yang terpenting. Semua data dienkripsi saat transit menggunakan TLS 1.3 dan saat disimpan dengan enkripsi AES-256. Infrastruktur kami sesuai dengan PCI DSS, dan kami tidak pernah menyimpan nomor kartu kredit mentah di server kami. Semua pemrosesan pembayaran ditangani oleh gateway pembayaran bersertifikat."
  },
  {
    question: "Seperti apa orientasi dan dukungan untuk pelanggan baru?",
    answer: "Setiap pelanggan baru di paket Pro dan Enterprise kami menerima sesi orientasi khusus untuk mengkonfigurasi sistem mereka. Pengguna paket pro mendapatkan dukungan email dan obrolan 24/7, sementara pengguna Enterprise memiliki manajer akun khusus dan jalur dukungan langsung dengan waktu respons yang dijamin."
  },
  {
    question: "Bagaimana sistem memutuskan animasi mana yang akan diputar?",
    answer: "Sistem menggunakan mesin aturan yang sederhana namun kuat. Anda dapat menentukan pemicu berdasarkan jenis transaksi (penjualan, pengembalian dana, pembatalan), status pembayaran (berhasil, gagal), atau bahkan SKU produk tertentu. Misalnya, animasi 'konfirmasi' diputar pada penjualan yang berhasil, sementara animasi 'kesalahan' diputar pada pembayaran yang gagal. Semuanya dapat dikonfigurasi sesuai kebutuhan Anda."
  }
];

export default function FaqSection() {
  return (
    <section id="faq" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">FAQ</div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Pertanyaan Anda, Terjawab</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Kami telah mengumpulkan jawaban atas pertanyaan paling umum yang kami terima. Jika Anda tidak menemukan apa yang Anda cari, jangan ragu untuk menghubungi tim kami secara langsung.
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
