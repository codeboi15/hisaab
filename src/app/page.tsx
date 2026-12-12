import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/sections/Hero";
import { Problem } from "@/components/sections/Problem";
import { Capabilities } from "@/components/sections/Capabilities";
import { Audiences } from "@/components/sections/Audiences";
import { Founder } from "@/components/sections/Founder";
import { DesignPartner } from "@/components/sections/DesignPartner";
import { Contact } from "@/components/sections/Contact";

export default function HomePage() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <Problem />
        <Capabilities />
        <Audiences />
        <Founder />
        <DesignPartner />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
