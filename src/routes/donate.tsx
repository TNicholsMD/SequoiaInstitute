import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { PageIntro } from "@/components/site/PageIntro";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/donate")({
  head: () => ({
    meta: [
      { title: "Donate — The Sequoia Institute" },
      {
        name: "description",
        content:
          "Support independent, non-partisan work protecting the integrity of facts. The Sequoia Institute is a 501(c)(3) nonprofit.",
      },
      { property: "og:title", content: "Support the Sequoia Institute" },
      {
        property: "og:description",
        content: "Help protect the integrity of facts. The Sequoia Institute is a 501(c)(3) nonprofit.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: DonatePage,
});

const IMPACT = [
  ["Archive", "Preserve the sources behind the stories we cover, so they can always be checked."],
  ["Research", "Fund careful investigations into how claims travel and change."],
  ["Teach", "Publish free, practical guides that help anyone evaluate information."],
] as const;

function DonatePage() {
  return (
    <>
      <PageIntro eyebrow="Donate" title={<>Plant something that <em>lasts</em></>}>
        The Sequoia Institute is a non-partisan 501(c)(3) nonprofit. Your support keeps our work
        independent and free for everyone to read.
      </PageIntro>

      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-10 md:grid-cols-3">
          {IMPACT.map(([title, body], i) => (
            <div key={title} className="border-t-2 border-forest pt-6">
              <span className="font-display text-5xl text-lichen">0{i + 1}</span>
              <h2 className="mt-3 text-3xl text-forest">{title}</h2>
              <p className="mt-3 leading-relaxed text-muted-foreground">{body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-24">
        <div className="bg-forest-gradient grid gap-8 rounded-md p-10 text-forest-foreground md:grid-cols-2 md:p-14">
          <div>
            <h2 className="text-4xl md:text-5xl">Give as an individual or organization</h2>
            <p className="mt-4 max-w-md text-forest-foreground/75">
              Tell us a little about yourself and we'll be in touch personally about the best way
              to give.
            </p>
          </div>
          <div className="flex items-end md:justify-end">
            <Button asChild size="lg" variant="lichen">
              <Link to="/partners">
                Get in touch about giving <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
