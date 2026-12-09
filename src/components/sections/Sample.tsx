import { illustration } from "@/content/copy";
import { Section } from "../Section";
import { SampleWorkflow } from "../SampleWorkflow";

export function Sample() {
  return (
    <Section id="illustration" index={illustration.index} label={illustration.label} title={illustration.headline} intro={illustration.intro} tone="band">
      <SampleWorkflow disclaimer={illustration.disclaimer} badge={illustration.badge} />
    </Section>
  );
}
