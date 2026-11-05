import { createFileRoute } from "@tanstack/react-router";
import { Mail, ShieldCheck, Sprout } from "lucide-react";
import { SubscribeForm } from "@/components/site/SubscribeForm";

export const Route = createFileRoute("/subscribe")({
  head: () => ({
    meta: [
      { title: "Subscribe to the Sequoia Dispatch — The Sequoia Institute" },
      {
        name: "description",
        content:
          "Get new articles, investigations and field guides from the Sequoia Institute in your inbox.",
      },
      { property: "og:title", content: "Subscribe to the Sequoia Dispatch" },
      {
        property: "og:description",
        content: "New articles and field guides from the Sequoia Institute, delivered by email.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SubscribePage,
});

const PERKS = [
  { icon: Sprout, text: "New articles and field guides as soon as they're published" },
  { icon: ShieldCheck, text: "Your email is never sold or shared" },
  { icon: Mail, text: "Unsubscribe at any time" },
];

function SubscribePage() {
  return (
    <section className="bg-forest-gradient text-forest-foreground">
      <div className="mx-auto grid min-h-[70vh] max-w-7xl items-center gap-16 px-6 py-24 lg:grid-cols-2">
        <div>
          <p className="eyebrow animate-rise text-lichen">The Sequoia Dispatch</p>
          <h1 className="animate-rise mt-4 text-6xl md:text-8xl [animation-delay:80ms]">
            Facts, <em className="text-lichen">in your inbox.</em>
          </h1>
          <p className="animate-rise mt-6 max-w-md text-lg text-forest-foreground/75 [animation-delay:160ms]">
            A calm, careful newsletter for people who'd rather understand than react.
          </p>
        </div>
        <div className="rounded-md border border-forest-foreground/15 bg-forest-foreground/5 p-8 md:p-10">
          <SubscribeForm tone="dark" />
          <ul className="mt-8 space-y-4">
            {PERKS.map((p) => (
              <li key={p.text} className="flex items-start gap-3 text-sm text-forest-foreground/80">
                <p.icon className="mt-0.5 h-4 w-4 shrink-0 text-lichen" />
                {p.text}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
