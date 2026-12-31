import { landingLimits } from "@/config/copy";
import { getArticles } from "@/lib/content";

export async function getLandingArticles() {
  return (await getArticles()).slice(0, landingLimits.articles);
}

/** List sudah tanpa `body`: body hanya diambil di halaman artikel. */
export async function getArticleSummaries() {
  return getArticles();
}
