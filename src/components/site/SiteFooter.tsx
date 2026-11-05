import { Link } from "@tanstack/react-router";
import { SequoiaMark } from "./SiteHeader";
import { useAuth } from "@/lib/auth-context";

export function SiteFooter() {
  const { session } = useAuth();

  return (
    <footer className="bg-forest-gradient text-forest-foreground">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-12">
        <div className="md:col-span-5">
          <div className="flex items-center gap-3">
            <SequoiaMark className="h-10 w-10 text-lichen" />
            <span className="font-display text-3xl">The Sequoia Institute</span>
          </div>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-forest-foreground/75">
            A non-partisan 501(c)(3) nonprofit working to safeguard the integrity of facts and
            ensure the public has access to reliable and accurate information.
          </p>
        </div>

        <div className="md:col-span-3">
          <p className="eyebrow text-lichen">Read</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link to="/articles" className="link-underline">All articles</Link></li>
            <li><Link to="/about" className="link-underline">About us</Link></li>
            <li><Link to="/subscribe" className="link-underline">Newsletter</Link></li>
          </ul>
        </div>

        <div className="md:col-span-4">
          <p className="eyebrow text-lichen">Support</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link to="/donate" className="link-underline">Donate</Link></li>
            <li><Link to="/partners" className="link-underline">Become a partner</Link></li>
            <li>
              {session ? (
                <Link to="/admin" className="link-underline">Staff dashboard</Link>
              ) : (
                <Link to="/auth" className="link-underline">Staff sign in</Link>
              )}
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-forest-foreground/15">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-2 px-6 py-6 text-xs text-forest-foreground/60 md:flex-row">
          <span>© {new Date().getUTCFullYear()} The Sequoia Institute</span>
          <span>Rooted in evidence. Grown in public.</span>
        </div>
      </div>
    </footer>
  );
}
