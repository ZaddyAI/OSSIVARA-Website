"use client";

import { useEffect, useRef, useState } from "react";
import Icon from "@/components/Icon";

export default function CodeBlock({
  title,
  code,
}: {
  title?: string;
  code: string;
}) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (timer.current) window.clearTimeout(timer.current);
    },
    [],
  );

  const copy = async () => {
    let ok = false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(code);
        ok = true;
      }
    } catch {
      ok = false;
    }
    if (!ok) {
      const area = document.createElement("textarea");
      area.value = code;
      area.style.position = "fixed";
      area.style.top = "-9999px";
      document.body.appendChild(area);
      area.select();
      try {
        ok = document.execCommand("copy");
      } catch {
        ok = false;
      }
      document.body.removeChild(area);
    }
    if (ok) {
      setCopied(true);
      if (timer.current) window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <div className="overflow-hidden rounded-md border border-dark-outline-variant bg-dark-surface-container-lowest">
      <div className="flex items-center justify-between gap-gutter-sm border-b border-dark-outline-variant bg-dark-surface-container px-gutter-md py-gutter-xs">
        <span className="font-label text-label-md text-dark-on-surface">
          {title ?? "code"}
        </span>
        <button
          type="button"
          onClick={copy}
          aria-live="polite"
          className="inline-flex items-center gap-gutter-xs rounded-xs px-gutter-sm py-1 font-label text-label-sm uppercase tracking-wider text-dark-on-surface-variant transition-colors hover:text-dark-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-dark-primary"
        >
          <Icon name={copied ? "check" : "content_copy"} className="text-[14px]" />
          <span>{copied ? "Copied" : "Copy"}</span>
        </button>
      </div>
      <pre className="overflow-x-auto p-gutter-md font-label text-label-md leading-relaxed text-dark-on-surface">
        {code}
      </pre>
    </div>
  );
}
