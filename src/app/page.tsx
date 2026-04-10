import Hero from "@/components/Hero";
import WhatWeDo from "@/components/WhatWeDo";
import Stats from "@/components/Stats";
import Showreel from "@/components/Showreel";
import Partners from "@/components/Partners";
import Services from "@/components/Services";
import Testimonials from "@/components/Testimonials";
import CTABanner from "@/components/CTABanner";
import ContactForm from "@/components/ContactForm";

export default function Home() {
  return (
    <>
      <Hero />
      <WhatWeDo />
      <Stats />
      <Showreel />
      <Partners />
      <Services />
      <Testimonials />
      <CTABanner />
      <ContactForm />
    </>
  );
}
