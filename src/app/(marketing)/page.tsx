import type { Metadata } from "next";

import {
  AudienceSection,
  CopilotSection,
  CreateSection,
  CtaSection,
  FaqSection,
  HeroSection,
  InsightsSection,
  ProcessSection,
  StorageSection,
  TestimonialsSection,
} from "@/features/marketing";

export const metadata: Metadata = {
  title: "Professional 3D Modeling",
  description:
    "Turn your ideas into editable 3D models with AI text to 3D. Design, edit and refine with powerful modeling tools, and get your creations ready for 3D printing, all in one workspace.",
};

/** Public landing page assembled from reusable marketing sections. */
export default function LandingPage() {
  return (
    <main>
      <HeroSection />
      <CreateSection />
      <CopilotSection />
      <ProcessSection />
      <StorageSection />
      <AudienceSection />
      <InsightsSection />
      <TestimonialsSection />
      <FaqSection />
      <CtaSection />
    </main>
  );
}
