import { Link } from "@tanstack/react-router";
import type { ArticleSummary } from "@/lib/articles";
import { formatDate } from "@/lib/articles";
import { cn } from "@/lib/utils";

export function ArticleMeta({ article, className }: { article: ArticleSummary; className?: string }) {
  return (
    <p className={cn("text-xs text-muted-foreground", className)}>
      {article.author_name} · {formatDate(article.published_at)} · {article.reading_minutes} min read
    </p>
  );
}

export function ArticleCover({
  src,
  alt,
  className,
  eager,
}: {
  src: string | null;
  alt: string;
  className?: string;
  eager?: boolean;
}) {
  return (
    <div className={cn("overflow-hidden rounded-sm bg-muted", className)}>
      {src ? (
        <img
          src={src}
          alt={alt}
          width={1200}
          height={800}
          loading={eager ? "eager" : "lazy"}
          className="img-zoom h-full w-full object-cover"
        />
      ) : (
        <div className="bg-forest-gradient flex h-full w-full items-center justify-center">
          <span className="font-display text-5xl text-lichen/60">SI</span>
        </div>
      )}
    </div>
  );
}

export function ArticleCard({ article, size = "md" }: { article: ArticleSummary; size?: "sm" | "md" }) {
  return (
    <Link
      to="/articles/$slug"
      params={{ slug: article.slug }}
      className="group block"
    >
      <ArticleCover src={article.cover_image_url} alt="" className="aspect-[3/2]" />
      <p className="eyebrow mt-4 text-moss">{article.category}</p>
      <h3
        className={cn(
          "mt-2 text-forest transition-colors group-hover:text-pine",
          size === "md" ? "text-3xl" : "text-2xl",
        )}
      >
        {article.title}
      </h3>
      {size === "md" && (
        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
          {article.excerpt}
        </p>
      )}
      <ArticleMeta article={article} className="mt-3" />
    </Link>
  );
}
