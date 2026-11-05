import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { ArrowRight, Archive, BookOpenCheck, RefreshCcw } from "lucide-react";
import heroImage from "@/assets/hero-sequoia.jpg";
import { publishedArticlesQuery } from "@/lib/articles";
import { ArticleCard, ArticleCover, ArticleMeta } from "@/components/site/ArticleCard";
import { SubscribeForm } from "@/components/site/SubscribeForm";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "The Sequoia Institute — Safeguarding the integrity of facts" },
      {
        name: "description",
        content:
          "Independent, non-partisan reporting, guides and analysis that protect the public record and help everyone find reliable information.",
      },
      { property: "og:title", content: "The Sequoia Institute — Safeguarding the integrity of facts" },
      {
        property: "og:description",
        content:
          "Independent, non-partisan reporting, guides and analysis that protect the public record.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(publishedArticlesQuery()),
  component: Home,
});

const PRINCIPLES = [
  {
    icon: Archive,
    title: "Preserve the source",
    body: "Every claim we cover is traced back to where it started — and archived so it can't quietly disappear.",
  },
  {
    icon: BookOpenCheck,
    title: "Explain the method",
    body: "We show how we know what we know, in plain language, so you can check our work.",
  },
  {
    icon: RefreshCcw,
    title: "Correct in the open",
    body: "When we're wrong, we say so at the top of the page, with what changed and when.",
  },
];

function Home() {
  const { data: articles } = useSuspenseQuery(publishedArticlesQuery());
  const lead = articles.find((a) => a.featured) ?? articles[0];
  const rest = articles.filter((a) => a.id !== lead?.id);
  const sidebar = rest.slice(0, 4);
  const more = rest.slice(4, 7);

  return (
    <>
      {/* Front page: lead story + latest */}
      <section className="mx-auto max-w-7xl px-6 pt-10 md:pt-14">
        <div className="rule-double pt-6">
          <div className="grid gap-12 lg:grid-cols-12">
            {lead ? (
              <Link
                to="/articles/$slug"
                params={{ slug: lead.slug }}
                className="group animate-rise lg:col-span-8"
              >
                <ArticleCover
                  src={lead.cover_image_url}
                  alt=""
                  eager
                  className="aspect-[16/10] shadow-leaf"
                />
                <p className="eyebrow mt-6 text-moss">{lead.category} · Featured</p>
                <h1 className="mt-3 text-5xl text-forest transition-colors group-hover:text-pine md:text-7xl">
                  {lead.title}
                </h1>
                <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
                  {lead.excerpt}
                </p>
                <ArticleMeta article={lead} className="mt-4" />
              </Link>
            ) : (
              <div className="lg:col-span-8">
                <h1 className="text-6xl text-forest">Our first stories are on the way.</h1>
              </div>
            )}

            <aside className="lg:col-span-4 lg:border-l lg:border-border lg:pl-10">
              <div className="flex items-baseline justify-between">
                <h2 className="text-3xl text-forest">The latest</h2>
                <Link to="/articles" className="eyebrow link-underline text-moss">
                  All articles
                </Link>
              </div>
              <ol className="mt-6 divide-y divide-border">
                {sidebar.map((a, i) => (
                  <li key={a.id} className="animate-rise py-5" style={{ animationDelay: `${120 + i * 70}ms` }}>
                    <Link to="/articles/$slug" params={{ slug: a.slug }} className="group flex gap-4">
                      <span className="font-display text-4xl leading-none text-lichen">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span>
                        <span className="eyebrow block text-moss">{a.category}</span>
                        <span className="mt-1 block font-display text-2xl leading-tight text-forest group-hover:text-pine">
                          {a.title}
                        </span>
                        <span className="mt-1 block text-xs text-muted-foreground">
                          {a.reading_minutes} min read
                        </span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ol>
            </aside>
          </div>
        </div>
      </section>

      {/* Mission band */}
      <section className="relative mt-20 overflow-hidden">
        <img
          src={heroImage}
          alt="Giant sequoia trees rising into morning mist"
          width={1600}
          height={1104}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="bg-canopy absolute inset-0" />
        <div className="relative mx-auto flex min-h-[560px] max-w-7xl flex-col justify-end px-6 py-16 text-forest-foreground">
          <p className="eyebrow text-lichen">Our mission</p>
          <p className="mt-4 max-w-4xl font-display text-4xl leading-tight md:text-6xl">
            Facts outlive arguments.{" "}
            <em className="text-lichen">We work to make sure they outlive the noise, too.</em>
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg" variant="lichen">
              <Link to="/about">
                Who we are <ArrowRight />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline-light">
              <Link to="/donate">Support the work</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Principles */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-10 md:grid-cols-3">
          {PRINCIPLES.map((p) => (
            <div key={p.title} className="border-t-2 border-forest pt-6">
              <p.icon className="h-6 w-6 text-moss" />
              <h3 className="mt-4 text-3xl text-forest">{p.title}</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">{p.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* More stories */}
      {more.length > 0 && (
        <section className="border-t border-border bg-card">
          <div className="mx-auto max-w-7xl px-6 py-20">
            <div className="flex items-baseline justify-between">
              <h2 className="text-4xl text-forest md:text-5xl">From the archive</h2>
              <Link to="/articles" className="eyebrow link-underline text-moss">
                Browse everything
              </Link>
            </div>
            <div className="mt-10 grid gap-12 md:grid-cols-3">
              {more.map((a) => (
                <ArticleCard key={a.id} article={a} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Subscribe */}
      <section className="bg-forest-gradient text-forest-foreground">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-20 md:grid-cols-2">
          <div>
            <p className="eyebrow text-lichen">The Sequoia Dispatch</p>
            <h2 className="mt-3 text-4xl md:text-5xl">
              Clear-eyed reporting, <em className="text-lichen">delivered quietly.</em>
            </h2>
            <p className="mt-4 max-w-md text-forest-foreground/75">
              New articles and field guides in your inbox. No spam, no outrage, unsubscribe anytime.
            </p>
          </div>
          <SubscribeForm tone="dark" />
        </div>
      </section>
    </>
  );
}
