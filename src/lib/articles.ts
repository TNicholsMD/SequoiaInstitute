import { queryOptions } from "@tanstack/react-query";
import { getPublishedArticle, listPublishedArticles } from "./articles.functions";

export type ArticleSummary = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  author_name: string;
  cover_image_url: string | null;
  featured: boolean;
  published_at: string | null;
  reading_minutes: number;
};

export type Article = ArticleSummary & { body: string };

export const ARTICLE_CATEGORIES = [
  "Essay",
  "Investigation",
  "Analysis",
  "Guide",
  "From the Institute",
] as const;

export const BUILT_IN_COVERS = [
  { url: "/images/article-stewards.jpg", label: "Seedling" },
  { url: "/images/article-statistic.jpg", label: "Evidence board" },
  { url: "/images/article-images.jpg", label: "Loupe" },
  { url: "/images/article-records.jpg", label: "Archive" },
  { url: "/images/article-nonpartisan.jpg", label: "Balance" },
] as const;

export function readingMinutes(body: string): number {
  const words = body.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 120);
}

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "long",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

export function formatDate(iso: string | null): string {
  if (!iso) return "";
  return dateFormatter.format(new Date(iso));
}

export const publishedArticlesQuery = () =>
  queryOptions({
    queryKey: ["articles", "published"],
    queryFn: () => listPublishedArticles(),
  });

export const articleQuery = (slug: string) =>
  queryOptions({
    queryKey: ["articles", "slug", slug],
    queryFn: () => getPublishedArticle({ data: { slug } }),
  });
