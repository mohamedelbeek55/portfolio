"use client";

import { useEffect, useState } from "react";
import { Check, Copy, X } from "lucide-react";

const icons = { idle: Copy, copied: Check, failed: X };

/** Icon button that copies `value`; `label` names it, e.g. "Copy email". */
export function CopyButton({ value, label }: { value: string; label: string }) {
  const [status, setStatus] = useState<keyof typeof icons>("idle");
  const Icon = icons[status];

  useEffect(() => {
    if (status === "idle") return;
    const t = window.setTimeout(() => setStatus("idle"), 2000);
    return () => window.clearTimeout(t);
  }, [status]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <span className="relative z-10 shrink-0">
      <button
        type="button"
        onClick={copy}
        aria-label={label}
        title={label}
        className="inline-flex size-10 items-center justify-center rounded-xl border border-line text-muted transition-colors hover:border-accent hover:text-accent"
      >
        <Icon
          aria-hidden="true"
          className={`size-4 ${status === "copied" ? "text-accent" : ""}`}
          strokeWidth={status === "idle" ? 1.75 : 2.25}
        />
      </button>
      {/* Announced to screen readers; also shown briefly under the button. */}
      <span
        role="status"
        className="pointer-events-none absolute top-full right-0 mt-1 text-xs font-medium whitespace-nowrap text-accent"
      >
        {status === "copied" ? "Copied" : status === "failed" ? "Couldn't copy" : ""}
      </span>
    </span>
  );
}
