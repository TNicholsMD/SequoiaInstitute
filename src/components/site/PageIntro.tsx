import type { ReactNode } from "react";

export function PageIntro({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="border-b border-border">
      <div className="mx-auto max-w-7xl px-6 pb-14 pt-16 md:pb-20 md:pt-24">
        <p className="eyebrow animate-rise text-moss">{eyebrow}</p>
        <h1 className="animate-rise mt-4 max-w-4xl text-5xl text-forest md:text-7xl [animation-delay:80ms]">
          {title}
        </h1>
        {children && (
          <div className="animate-rise mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground [animation-delay:160ms]">
            {children}
          </div>
        )}
      </div>
    </section>
  );
}
