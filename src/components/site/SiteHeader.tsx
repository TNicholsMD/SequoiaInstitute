import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const NAV = [
  { to: "/articles", label: "Articles" },
  { to: "/about", label: "About" },
  { to: "/partners", label: "Partners" },
  { to: "/subscribe", label: "Subscribe" },
] as const;

const today = new Intl.DateTimeFormat("en-US", {
  weekday: "long",
  month: "long",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="border-b border-border bg-background">
      <div className="hidden border-b border-border md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2 text-xs text-muted-foreground">
          <span suppressHydrationWarning>{today.format(new Date())}</span>
          <span className="eyebrow">Non-partisan · 501(c)(3) nonprofit</span>
        </div>
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-5">
        <Link to="/" className="group flex items-center gap-3" onClick={() => setOpen(false)}>
          <SequoiaMark className="h-9 w-9 text-forest transition-transform duration-500 group-hover:-translate-y-0.5" />
          <span className="font-display text-2xl leading-none text-forest md:text-3xl">
            The Sequoia Institute
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="link-underline text-sm font-medium text-foreground/80 hover:text-forest"
              activeProps={{ className: "text-forest" }}
            >
              {item.label}
            </Link>
          ))}
          <Button asChild size="sm">
            <Link to="/donate">Donate</Link>
          </Button>
        </nav>

        <button
          type="button"
          className="md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <nav className="animate-rise border-t border-border px-6 pb-6 md:hidden">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              onClick={() => setOpen(false)}
              className="block border-b border-border py-4 font-display text-2xl text-forest"
            >
              {item.label}
            </Link>
          ))}
          <Button asChild className="mt-6 w-full">
            <Link to="/donate" onClick={() => setOpen(false)}>
              Donate
            </Link>
          </Button>
        </nav>
      )}
    </header>
  );
}

export function SequoiaMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true" fill="none">
      <path d="M20 3 L27 15 H23.5 L29 24 H24.5 L31 33 H9 L15.5 24 H11 L16.5 15 H13 Z" fill="currentColor" />
      <rect x="18" y="33" width="4" height="5" fill="currentColor" />
    </svg>
  );
}
