import { useState, type FormEvent } from "react";
import { z } from "zod";
import { toast } from "sonner";
import { ArrowRight, Check } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const emailSchema = z
  .string()
  .trim()
  .toLowerCase()
  .email({ message: "Please enter a valid email address." })
  .max(255, { message: "That email is too long." });

export function SubscribeForm({ tone = "light" }: { tone?: "light" | "dark" }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "saving" | "done">("idle");
  const [error, setError] = useState<string | null>(null);
  const dark = tone === "dark";

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    const parsed = emailSchema.safeParse(email);
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Please enter a valid email.");
      return;
    }
    setStatus("saving");
    const { error: insertError } = await supabase
      .from("subscribers")
      .insert({ email: parsed.data });
    if (insertError && insertError.code !== "23505") {
      setStatus("idle");
      toast.error("We couldn't save your email. Please try again.");
      return;
    }
    setStatus("done");
    toast.success(
      insertError ? "You're already on the list — thank you!" : "You're subscribed. Welcome!",
    );
  }

  if (status === "done") {
    return (
      <div
        className={cn(
          "flex items-center gap-3 rounded-md border px-4 py-4 text-sm",
          dark ? "border-lichen/40 text-forest-foreground" : "border-moss/40 text-forest",
        )}
      >
        <Check className="h-5 w-5 text-moss" />
        Thanks — you'll get our next dispatch in your inbox.
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="w-full">
      <div
        className={cn(
          "flex flex-col gap-2 sm:flex-row sm:items-stretch",
        )}
      >
        <label htmlFor={`subscribe-email-${tone}`} className="sr-only">
          Email address
        </label>
        <input
          id={`subscribe-email-${tone}`}
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder="you@example.org"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          maxLength={255}
          className={cn(
            "h-12 flex-1 rounded-md border px-4 text-base outline-none transition focus-visible:ring-2",
            dark
              ? "border-forest-foreground/30 bg-forest-foreground/5 text-forest-foreground placeholder:text-forest-foreground/50 focus-visible:ring-lichen"
              : "border-input bg-card text-foreground placeholder:text-muted-foreground focus-visible:ring-ring",
          )}
        />
        <Button
          type="submit"
          size="lg"
          variant={dark ? "lichen" : "default"}
          className="h-12"
          disabled={status === "saving"}
        >
          {status === "saving" ? "Subscribing…" : "Subscribe"}
          <ArrowRight />
        </Button>
      </div>
      {error && (
        <p className={cn("mt-2 text-sm", dark ? "text-lichen" : "text-destructive")}>{error}</p>
      )}
    </form>
  );
}
