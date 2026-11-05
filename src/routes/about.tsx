import { createFileRoute, Link } from "@tanstack/react-router";
import heroImage from "@/assets/hero-sequoia.jpg";
import { PageIntro } from "@/components/site/PageIntro";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About us — The Sequoia Institute" },
      {
        name: "description",
        content:
          "The Sequoia Institute is a non-partisan 501(c)(3) nonprofit safeguarding the integrity of facts and public access to accurate information.",
      },
      { property: "og:title", content: "About the Sequoia Institute" },
      {
        property: "og:description",
        content: "A non-partisan 501(c)(3) nonprofit safeguarding the integrity of facts.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

const VALUES = [
  ["Non-partisan", "We apply the same standards to every claim, no matter who makes it."],
  ["Transparent", "Our sources, methods and funding partners are always disclosed."],
  ["Accountable", "Corrections are made openly, with a record of what changed."],
  ["Public", "Our work is free to read, share and build on."],
] as const;

function AboutPage() {
  return (
    <>
      <PageIntro eyebrow="About us" title={<>Tending the shared record of <em>what is true</em></>}>
        The Sequoia Institute is a non-partisan 501(c)(3) nonprofit organization working to
        safeguard the integrity of facts and ensure the public has access to reliable and accurate
        information.
      </PageIntro>

      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-20 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="overflow-hidden rounded-sm shadow-leaf">
            <img
              src={heroImage}
              alt="Giant sequoias in morning light"
              width={1600}
              height={1104}
              loading="lazy"
              className="aspect-[4/5] w-full object-cover"
            />
          </div>
        </div>
        <div className="lg:col-span-7 lg:pl-8">
          <h2 className="text-4xl text-forest md:text-5xl">Why the sequoia?</h2>
          <div className="mt-6 space-y-5 text-lg leading-relaxed text-foreground/85">
            <p>
              Giant sequoias can stand for three thousand years. They survive fire, drought and
              storms not because any one tree is invincible, but because their roots interlock
              with their neighbours' — a shared foundation that holds the whole grove up.
            </p>
            <p>
              Public knowledge works the same way. A fact holds up because it is connected to
              sources, methods and people willing to check them. When those connections break,
              trust erodes for everyone.
            </p>
            <p>
              We exist to strengthen those roots: preserving sources, explaining methods, and
              correcting openly — for readers of every background and belief.
            </p>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-card">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <p className="eyebrow text-moss">What we stand for</p>
          <div className="mt-8 grid gap-px overflow-hidden rounded-sm border border-border bg-border md:grid-cols-2 lg:grid-cols-4">
            {VALUES.map(([title, body]) => (
              <div key={title} className="bg-card p-8">
                <h3 className="text-3xl text-forest">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 py-24 text-center">
        <h2 className="text-4xl text-forest md:text-6xl">Grow the grove with us.</h2>
        <p className="mx-auto mt-5 max-w-xl text-muted-foreground">
          Whether you're a reader, a researcher or an organization, there's a place for you here.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button asChild size="lg">
            <Link to="/partners">Become a partner</Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link to="/subscribe">Subscribe</Link>
          </Button>
        </div>
      </section>
    </>
  );
}
