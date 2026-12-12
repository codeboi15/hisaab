import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Section } from "@/components/Section";
import { SampleWorkflow } from "@/components/SampleWorkflow";
import { illustration } from "@/content/copy";

export const metadata: Metadata = {
  title: "A typical month of accounting work, illustrated",
  description: illustration.intro,
  alternates: { canonical: "/illustration" },
};

export default function IllustrationPage() {
  return (
    <>
      <Header />
      <main id="main">
        <Section id="illustration" label={illustration.label} title={illustration.headline} intro={illustration.intro} tone="band">
          <SampleWorkflow disclaimer={illustration.disclaimer} badge={illustration.badge} />
          <p className="mt-12 text-[15px]">
            <a href="/" className="link-arrow">← {illustration.back}</a>
          </p>
        </Section>
      </main>
      <Footer />
    </>
  );
}
