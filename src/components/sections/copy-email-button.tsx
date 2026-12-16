"use client";

import { useEffect, useState } from "react";
import { Check, Copy } from "lucide-react";

export function CopyEmailButton({ email }: { email: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");

  useEffect(() => {
    if (status === "idle") return;
    const t = window.setTimeout(() => setStatus("idle"), 2000);
    return () => window.clearTimeout(t);
  }, [status]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <span className="inline-flex items-center gap-3">
      <button
        type="button"
        onClick={copy}
        className="inline-flex h-10 items-center gap-2 rounded-full border border-line-strong px-4 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
      >
        {status === "copied" ? (
          <Check aria-hidden="true" className="size-4 text-accent" strokeWidth={2} />
        ) : (
          <Copy aria-hidden="true" className="size-4" strokeWidth={1.75} />
        )}
        Copy email
      </button>
      {/* Announced to screen readers; also visible as a short confirmation. */}
      <span role="status" aria-live="polite" className="text-sm text-muted">
        {status === "copied" ? "Copied" : status === "failed" ? "Couldn't copy — select the address instead" : ""}
      </span>
    </span>
  );
}
