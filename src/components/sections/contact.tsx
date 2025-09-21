'use client';

import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { Mail, Phone, MapPin } from "lucide-react";

const formSchema = z.object({
  name: z.string().min(2, { message: "Nama harus terdiri dari minimal 2 karakter." }),
  email: z.string().email({ message: "Silakan masukkan alamat email yang valid." }),
  message: z.string().min(10, { message: "Pesan Anda harus terdiri dari minimal 10 karakter." }),
});

export default function ContactSection() {
  const { toast } = useToast();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values);
    toast({
      title: "Pesan Diterima!",
      description: "Terima kasih atas minat Anda. Kami telah menerima pesan Anda dan akan menghubungi Anda dalam satu hari kerja.",
    });
    form.reset();
  }

  return (
    <section id="contact" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">Hubungi Kami</div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Mari Mulai Percakapan</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Penasaran bagaimana MotionPOS dapat mengubah bisnis Anda? Atau mungkin Anda memiliki pertanyaan spesifik untuk tim kami. Kami di sini untuk memberikan jawaban dan memandu Anda menuju solusi yang sempurna. Hubungi kami hari ini.
            </p>
          </div>
        </div>
        <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto py-12">
          <div className="flex flex-col gap-8">
             <Card>
                <CardContent className="p-6 flex items-start gap-4">
                  <Mail className="h-8 w-8 text-primary mt-1" />
                  <div>
                    <h3 className="text-lg font-semibold">Email Kami</h3>
                    <p className="text-muted-foreground">Untuk demo, penjualan, dan pertanyaan umum.</p>
                    <a href="mailto:halo@motionpos.com" className="text-primary hover:underline">halo@motionpos.com</a>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6 flex items-start gap-4">
                  <Phone className="h-8 w-8 text-primary mt-1" />
                  <div>
                    <h3 className="text-lg font-semibold">Telepon Kami</h3>
                    <p className="text-muted-foreground">Untuk dukungan mendesak atau pertanyaan penjualan langsung.</p>
                    <a href="tel:+18005550199" className="text-primary hover:underline">+1 (800) 555-0199</a>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6 flex items-start gap-4">
                  <MapPin className="h-8 w-8 text-primary mt-1" />
                  <div>
                    <h3 className="text-lg font-semibold">Kantor Pusat Kami</h3>
                    <p className="text-muted-foreground">123 Animation Avenue</p>
                    <p className="text-muted-foreground">Creativity City, CA 90210</p>
                  </div>
                </CardContent>
              </Card>
          </div>
          <div>
            <Card>
              <CardContent className="p-8">
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Nama Lengkap</FormLabel>
                          <FormControl>
                            <Input placeholder="Nama Anda" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Alamat Email</FormLabel>
                          <FormControl>
                            <Input placeholder="email.anda@contoh.com" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="message"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Pesan Anda</FormLabel>
                          <FormControl>
                            <Textarea placeholder="Beri tahu kami bagaimana kami dapat membantu..." {...field} rows={6} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <Button type="submit" className="w-full" size="lg">Kirim Pesan</Button>
                  </form>
                </Form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
