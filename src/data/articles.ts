import { ARTICLES_PART_1 } from "./articles-part1";
import { ARTICLES_PART_2 } from "./articles-part2";
import type { ArticleItem } from "./article-types";

export type { ArticleItem, ArticleSection, ArticleTable } from "./article-types";

export const ARTICLES: ArticleItem[] = [...ARTICLES_PART_1, ...ARTICLES_PART_2];

export function getArticleBySlug(slug: string): ArticleItem | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}

export function getArticlesBySlugs(slugs: string[]): ArticleItem[] {
  return slugs
    .map((slug) => ARTICLES.find((a) => a.slug === slug))
    .filter((a): a is ArticleItem => Boolean(a));
}
