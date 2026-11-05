import ReactMarkdown from "react-markdown";
import { cn } from "@/lib/utils";

/** Renders article markdown safely (no raw HTML). */
export function Markdown({ children, className }: { children: string; className?: string }) {
  return (
    <div className={cn("prose-forest", className)}>
      <ReactMarkdown skipHtml>{children}</ReactMarkdown>
    </div>
  );
}
