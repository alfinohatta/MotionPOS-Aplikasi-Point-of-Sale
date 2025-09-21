import HomeSection from "@/components/sections/home";
import ServicesSection from "@/components/sections/services";
import CollectionsSection from "@/components/sections/collections";
import TestimonialsSection from "@/components/sections/testimonials";
import PricingSection from "@/components/sections/pricing";
import AboutSection from "@/components/sections/about";
import PartnersSection from "@/components/sections/partners";
import EventsSection from "@/components/sections/events";
import FaqSection from "@/components/sections/faq";
import CareersSection from "@/components/sections/careers";
import ContactSection from "@/components/sections/contact";
import Header from "@/components/common/header";
import Footer from "@/components/common/footer";
import FloatingLogos from "@/components/3d/floating-logos";


export default function Home() {
  return (
    <>
      <Header />
      <main>
        <HomeSection />
        <ServicesSection />
        <CollectionsSection />
        <TestimonialsSection />
        <PricingSection />
        <AboutSection />
        <PartnersSection />
        <EventsSection />
        <FaqSection />
        <CareersSection />
        <ContactSection />
        <FloatingLogos />
      </main>
      <Footer />
    </>
  );
}
