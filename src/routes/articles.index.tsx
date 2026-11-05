import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { z } from "zod";
import { useMemo } from "react";
import { Search } from "lucide-react";
import { publishedArticlesQuery } from "@/lib/articles";
import { ArticleCard } from "@/components/site/ArticleCard";
import { PageIntro } from "@/components/site/PageIntro";
import { cn } from "@/lib/utils";

const searchSchema = z.object({
  category: z.string().max(60).optional().catch(undefined),
  q: z.string().max(100).optional().catch(undefined),
});

export const Route = createFileRoute("/articles/")({
  validateSearch: searchSchema,
  head: () => ({
    meta: [
      { title: "Articles — The Sequoia Institute" },
      {
        name: "description",
        content:
          "Essays, investigations, analysis and practical guides on facts, sources and the public record.",
      },
      { property: "og:title", content: "Articles — The Sequoia Institute" },
      {
        property: "og:description",
        content: "Essays, investigations, analysis and practical guides on facts and sources.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(publishedArticlesQuery()),
  component: ArticlesPage,
});

function ArticlesPage() {
  const { data: articles } = useSuspenseQuery(publishedArticlesQuery());
  const { category, q } = Route.useSearch();
  const navigate = Route.useNavigate();

  const categories = useMemo(
    () => Array.from(new Set(articles.map((a) => a.category))).sort(),
    [articles],
  );

  const filtered = useMemo(() => {
    const term = q?.trim().toLowerCase();
    return articles.filter(
      (a) =>
        (!category || a.category === category) &&
        (!term ||
          a.title.toLowerCase().includes(term) ||
          a.excerpt.toLowerCase().includes(term)),
    );
  }, [articles, category, q]);

  return (
    <>
      <PageIntro eyebrow="Articles" title="Reporting rooted in evidence">
        Essays, investigations and practical guides from the Sequoia Institute.
      </PageIntro>

      <div className="sticky top-0 z-10 border-b border-border bg-background/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-4 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-2">
            <FilterChip active={!category} onClick={() => navigate({ search: (s) => ({ ...s, category: undefined }) })}>
              All
            </FilterChip>
            {categories.map((c) => (
              <FilterChip
                key={c}
                active={category === c}
                onClick={() => navigate({ search: (s) => ({ ...s, category: c }) })}
              >
                {c}
              </FilterChip>
            ))}
          </div>
          <label className="relative block md:w-72">
            <span className="sr-only">Search articles</span>
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="search"
              defaultValue={q ?? ""}
              placeholder="Search articles"
              maxLength={100}
              onChange={(e) =>
                navigate({
                  search: (s) => ({ ...s, q: e.target.value || undefined }),
                  replace: true,
                })
              }
              className="h-10 w-full rounded-md border border-input bg-card pl-9 pr-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
          </label>
        </div>
      </div>

      <section className="mx-auto max-w-7xl px-6 py-14">
        {filtered.length === 0 ? (
          <div className="py-20 text-center">
            <p className="font-display text-3xl text-forest">No articles match that search.</p>
            <Link to="/articles" search={{}} className="link-underline mt-4 inline-block text-sm text-moss">
              Clear filters
            </Link>
          </div>
        ) : (
          <div className="grid gap-x-10 gap-y-16 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((a) => (
              <ArticleCard key={a.id} article={a} />
            ))}
          </div>
        )}
      </section>
    </>
  );
}

function FilterChip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "rounded-full border px-4 py-1.5 text-sm transition-colors",
        active
          ? "border-forest bg-forest text-forest-foreground"
          : "border-border text-foreground/75 hover:border-moss hover:text-forest",
      )}
    >
      {children}
    </button>
  );
}
