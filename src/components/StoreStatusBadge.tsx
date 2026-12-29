"use client";

import { useEffect, useId, useState } from "react";
import {
  AUBURN_STATUS_FALLBACK,
  auburnStatusInlineScript,
  getAuburnHoursStatus,
  type AuburnHoursStatus,
} from "@/lib/store-status";

function readClientStatus(): AuburnHoursStatus | null {
  if (typeof window === "undefined") return null;
  return getAuburnHoursStatus();
}

export function StoreStatusBadge({ className = "" }: { className?: string }) {
  const id = useId();
  const [status, setStatus] = useState<AuburnHoursStatus | null>(readClientStatus);

  useEffect(() => {
    const update = () => setStatus(getAuburnHoursStatus());
    update();
    const timer = window.setInterval(update, 30_000);
    return () => window.clearInterval(timer);
  }, []);

  const open = status?.open ?? false;
  const label = status?.label ?? AUBURN_STATUS_FALLBACK;
  const tone = status ? (open ? "is-open" : "is-closed") : "";

  return (
    <>
      <p
        id={id}
        className={`hero-status ${tone} ${className}`.trim()}
        aria-live="polite"
        suppressHydrationWarning
      >
        <span className="hero-status-dot" aria-hidden="true" />
        <span data-status-label="" suppressHydrationWarning>
          {label}
        </span>
      </p>
      <script
        type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: auburnStatusInlineScript(id) }}
      />
    </>
  );
}
