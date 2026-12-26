"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

export function CopyEmailButton({ email }) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard may be blocked in restricted contexts
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex items-center gap-2 rounded-full border border-border bg-surface-elevated px-5 py-2.5 text-xs font-medium text-foreground transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/60 hover:text-accent active:scale-95"
    >
      {copied ? (
        <span className="animate-pop-in inline-flex items-center gap-2">
          <Check className="h-3.5 w-3.5 text-accent" />
          Copied {email}
        </span>
      ) : (
        <>
          <Copy className="h-3.5 w-3.5" />
          Copy Email
        </>
      )}
    </button>
  );
}
