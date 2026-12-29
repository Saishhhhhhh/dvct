import { contentRepository } from "@/lib/content-repository";
import { Hero } from "@/components/website/Hero";
import { BentoCapabilities } from "@/components/website/BentoCapabilities";
import { WorkCarousel } from "@/components/website/WorkCarousel";
import { AiWorkflow } from "@/components/website/AiWorkflow";
import { EcosystemLight } from "@/components/website/EcosystemLight";
import { EngineeringProcess } from "@/components/website/EngineeringProcess";
import { ContactPreviewSection } from "@/components/website/ContactPreviewSection";

export default function HomePage() {
  const company = contentRepository.getCompanyProfile();
  const featuredProjects = contentRepository.getHomeFeaturedProjects();
  const processSteps = contentRepository.getProcessSteps();

  return (
    <>
      <Hero company={company} />
      <BentoCapabilities />
      <WorkCarousel projects={featuredProjects} />
      <AiWorkflow />
      <EcosystemLight />
      <EngineeringProcess steps={processSteps} />
      <ContactPreviewSection />
    </>
  );
}
