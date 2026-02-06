"use client";

import { useState } from "react";

type CodeBlockProps = {
  inline?: boolean;
  className?: string;
  children: React.ReactNode;
};

export default function CodeBlock({ inline, className, children }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);
  const language = className?.replace("language-", "") ?? "text";

  if (inline) {
    return (
      <code className="rounded bg-zinc-100 px-1 py-0.5 text-sm text-zinc-800 dark:bg-zinc-800 dark:text-zinc-100">
        {children}
      </code>
    );
  }

  const code = String(children).replace(/\n$/, "");

  return (
    <div
      data-testid="code-block"
      className="group relative my-6 overflow-hidden rounded-lg border border-zinc-200 bg-zinc-950 text-zinc-100 dark:border-zinc-800"
    >
      <div className="flex items-center justify-between border-b border-zinc-800 px-4 py-2 text-xs uppercase tracking-wide text-zinc-400">
        <span>{language}</span>
        <button
          type="button"
          data-testid="copy-code-button"
          onClick={async () => {
            await navigator.clipboard.writeText(code);
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
          }}
          className="rounded-md border border-zinc-700 px-2 py-1 text-xs text-zinc-200 transition hover:border-zinc-500"
          aria-label="Copy code"
        >
          {copied ? "Copied" : "Copy"}
        </button>
        <button
          type="button"
          data-testid="code-block-copy"
          onClick={async () => {
            await navigator.clipboard.writeText(code);
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
          }}
          className="sr-only"
          aria-label="Copy code (compat)"
        >
          Copy
        </button>
      </div>
      <pre className="overflow-x-auto px-4 py-3 text-sm">
        <code>{code}</code>
      </pre>
    </div>
  );
}
