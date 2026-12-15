import {
  INSIGHTS,
  getInsightBySlug as findInsightBySlug,
  type InsightArticle,
} from "@/data/insights";

export type { InsightArticle };

export function getAllInsights(): InsightArticle[] {
  return INSIGHTS;
}

export function getInsightBySlug(slug: string): InsightArticle | undefined {
  return findInsightBySlug(slug);
}

export function getInsightsBySlugs(slugs: string[]): InsightArticle[] {
  return INSIGHTS.filter((i) => slugs.includes(i.slug));
}
