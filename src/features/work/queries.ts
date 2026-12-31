import { landingLimits, workMetaRange } from "@/config/copy";
import { getProjects } from "@/lib/content";

export async function getLandingProjects() {
  return (await getProjects()).slice(0, landingLimits.projects);
}

export async function getProjectCountLabel() {
  const count = (await getProjects()).length;
  const words = ["ZERO", "ONE", "TWO", "THREE", "FOUR", "FIVE", "SIX"];

  return `${words[count] ?? count} PROJECTS / ${workMetaRange}`;
}
