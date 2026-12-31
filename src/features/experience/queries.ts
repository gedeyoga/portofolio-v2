import { landingLimits } from "@/config/copy";
import { getExperiences } from "@/lib/content";

export async function getLandingExperiences() {
  return (await getExperiences()).slice(0, landingLimits.projects);
}
