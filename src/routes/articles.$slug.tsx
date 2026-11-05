import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { ArrowLeft, Link2 } from "lucide-react";
import { toast } from "sonner";
import { articleQuery, formatDate, publishedArticlesQuery } from "@/lib/articles";
import { ArticleCard, ArticleCover } from "@/components/site/ArticleCard";
import { Markdown } from "@/components/site/Markdown";
import { SubscribeForm } from "@/components/site/SubscribeForm";

export const Route = createFileRoute("/articles/$slug")({
  loader: async ({ context, params }) => {
    const [article] = await Promise.all([
      context.queryClient.ensureQueryData(articleQuery(params.slug)),
      context.queryClient.ensureQueryData(publishedArticlesQuery()),
    ]);
    if (!article) throw notFound();
    return article;
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [
          { title: "Article unavailable — The Sequoia Institute" },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    const title = `${loaderData.title} — The Sequoia Institute`;
    return {
      meta: [
        { title },
        { name: "description", content: loaderData.excerpt },
        { property: "og:title", content: title },
        { property: "og:description", content: loaderData.excerpt },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  notFoundComponent: () => (
    <div className="mx-auto max-w-2xl px-6 py-32 text-center">
      <p className="eyebrow text-moss">Not found</p>
      <h1 className="mt-3 text-5xl text-forest">We couldn't find that article</h1>
      <Link to="/articles" className="link-underline mt-6 inline-block text-moss">
        Back to all articles
      </Link>
    </div>
  ),
  component: ArticlePage,
});

function ArticlePage() {
  const { slug } = Route.useParams();
  const { data: article } = useSuspenseQuery(articleQuery(slug));
  const { data: all } = useSuspenseQuery(publishedArticlesQuery());
  if (!article) return null;

  const related = all
    .filter((a) => a.id !== article.id)
    .sort((a, b) => Number(b.category === article.category) - Number(a.category === article.category))
    .slice(0, 3);

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      toast.success("Link copied");
    } catch {
      toast.error("Couldn't copy the link");
    }
  }

  return (
    <article>
      <header className="mx-auto max-w-4xl px-6 pt-12 text-center md:pt-20">
        <Link to="/articles" className="eyebrow link-underline inline-flex items-center gap-2 text-moss">
          <ArrowLeft className="h-3 w-3" /> Articles
        </Link>
        <p className="eyebrow mt-8 text-moss">{article.category}</p>
        <h1 className="animate-rise mt-4 text-5xl text-forest md:text-7xl">{article.title}</h1>
        <p className="animate-rise mx-auto mt-6 max-w-2xl font-display text-2xl italic leading-snug text-muted-foreground [animation-delay:100ms]">
          {article.excerpt}
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-sm text-muted-foreground">
          <span className="font-medium text-forest">{article.author_name}</span>
          <span aria-hidden>·</span>
          <time dateTime={article.published_at ?? undefined}>{formatDate(article.published_at)}</time>
          <span aria-hidden>·</span>
          <span>{article.reading_minutes} min read</span>
          <button
            type="button"
            onClick={copyLink}
            className="inline-flex items-center gap-1 rounded-full border border-border px-3 py-1 text-xs hover:border-moss hover:text-forest"
          >
            <Link2 className="h-3 w-3" /> Copy link
          </button>
        </div>
      </header>

      {article.cover_image_url && (
        <div className="mx-auto mt-12 max-w-6xl px-6">
          <ArticleCover src={article.cover_image_url} alt="" eager className="aspect-[2/1] shadow-leaf" />
        </div>
      )}

      <div className="mx-auto max-w-2xl px-6 py-16">
        <Markdown>{article.body}</Markdown>

        <div className="mt-16 rounded-md border border-border bg-card p-8">
          <p className="eyebrow text-moss">The Sequoia Dispatch</p>
          <p className="mt-2 font-display text-3xl text-forest">Get the next article in your inbox.</p>
          <div className="mt-5">
            <SubscribeForm />
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="border-t border-border bg-card">
          <div className="mx-auto max-w-7xl px-6 py-16">
            <h2 className="text-4xl text-forest">Keep reading</h2>
            <div className="mt-10 grid gap-12 md:grid-cols-3">
              {related.map((a) => (
                <ArticleCard key={a.id} article={a} size="sm" />
              ))}
            </div>
          </div>
        </section>
      )}
    </article>
  );
}
