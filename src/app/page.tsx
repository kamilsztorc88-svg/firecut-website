import { buildPageMetadata } from "@/lib/seo";
import { Hero } from "@/components/sections/hero";
import { ProblemSolution } from "@/components/sections/problem-solution";
import { ServicesSection } from "@/components/sections/services-section";
import { ComparisonSection } from "@/components/sections/comparison-section";
import { Configurator } from "@/components/forms/configurator";
import { ProcessSection } from "@/components/sections/process-section";
import { ProductionSection } from "@/components/sections/production-section";
import { VideoGallerySection } from "@/components/sections/video-gallery-section";
import { ExpertiseSection } from "@/components/sections/expertise-section";
import { SegmentsSection } from "@/components/sections/segments-section";
import { WhyUsSection } from "@/components/sections/why-us-section";
import { KnowledgePreviewSection } from "@/components/sections/knowledge-preview-section";
import { FaqSection } from "@/components/sections/faq-section";
import { FinalCtaSection } from "@/components/sections/final-cta-section";

export const metadata = buildPageMetadata({ path: "/" });

export default function Home() {
  return (
    <>
      <Hero />
      <ProblemSolution />
      <ServicesSection />
      <ComparisonSection />
      <Configurator />
      <ProcessSection />
      <ProductionSection />
      <VideoGallerySection />
      <ExpertiseSection />
      <SegmentsSection />
      <WhyUsSection />
      <KnowledgePreviewSection />
      <FaqSection />
      <FinalCtaSection />
    </>
  );
}
