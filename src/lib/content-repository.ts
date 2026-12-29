import { companyProfile, engineeringProcessSteps } from "@/content/company";
import { projectsData } from "@/content/projects";
import { servicesData } from "@/content/services";
import { technologyGroups } from "@/content/technologies";
import type {
  CompanyProfile,
  ProcessStep,
  ProjectItem,
  ServiceItem,
  TechnologyGroup,
} from "@/content/types";

/**
 * Local typed content repository.
 * Designed as a clean integration boundary so Phase 2/3 can swap in
 * a headless CMS (e.g. Payload or Sanity) without changing page or UI components.
 */
export interface ContentRepository {
  getCompanyProfile(): CompanyProfile;
  getProcessSteps(): ProcessStep[];
  getPublishedServices(): ServiceItem[];
  getHomeFeaturedServices(): ServiceItem[];
  getPublishedProjects(): ProjectItem[];
  getHomeFeaturedProjects(): ProjectItem[];
  getTechnologyGroups(): TechnologyGroup[];
}

export const contentRepository: ContentRepository = {
  getCompanyProfile: () => companyProfile,
  getProcessSteps: () => engineeringProcessSteps,
  getPublishedServices: () =>
    servicesData.filter((service) => service.state === "published"),
  getHomeFeaturedServices: () =>
    servicesData.filter(
      (service) => service.state === "published" && service.featuredOnHome
    ),
  getPublishedProjects: () =>
    projectsData.filter((project) => project.state === "published"),
  getHomeFeaturedProjects: () =>
    projectsData.filter(
      (project) => project.state === "published" && project.featuredOnHome
    ),
  getTechnologyGroups: () => technologyGroups,
};
