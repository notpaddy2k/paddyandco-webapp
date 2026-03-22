import { Navigation } from "@/components/navigation";
import { Hero } from "@/components/hero";
import { WhatWeDo } from "@/components/what-we-do";
import { CaseStudy } from "@/components/case-study";
import { Process } from "@/components/process";
import { Pricing } from "@/components/pricing";
import { About } from "@/components/about";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <main>
      <Navigation />
      <Hero />
      <WhatWeDo />
      <CaseStudy />
      <Process />
      <Pricing />
      <About />
      <Contact />
      <Footer />
    </main>
  );
}
