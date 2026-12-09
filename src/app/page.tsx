import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/sections/Hero";
import { Problem } from "@/components/sections/Problem";
import { Sample } from "@/components/sections/Sample";
import { Capabilities } from "@/components/sections/Capabilities";
import { DataSources } from "@/components/sections/DataSources";
import { Audiences } from "@/components/sections/Audiences";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Integrations } from "@/components/sections/Integrations";
import { Founder } from "@/components/sections/Founder";
import { DesignPartner } from "@/components/sections/DesignPartner";
import { Faq } from "@/components/sections/Faq";
import { Contact } from "@/components/sections/Contact";

export default function HomePage() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <Problem />
        <Capabilities />
        <Sample />
        <DataSources />
        <Audiences />
        <HowItWorks />
        <Integrations />
        <Founder />
        <DesignPartner />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
