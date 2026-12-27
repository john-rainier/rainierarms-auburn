"use client";

import { useEffect, useState } from "react";
import { auburnStatusLabel } from "@/lib/store-status";

export function StoreStatusBadge({ className = "" }: { className?: string }) {
  const [label, setLabel] = useState<"Open" | "Closed" | null>(null);

  useEffect(() => {
    const update = () => setLabel(auburnStatusLabel());
    update();
    const timer = window.setInterval(update, 30_000);
    return () => window.clearInterval(timer);
  }, []);

  const open = label === "Open";

  return (
    <p
      className={`hero-status ${open ? "is-open" : "is-closed"} ${className}`.trim()}
      aria-live="polite"
    >
      <span className="hero-status-dot" aria-hidden="true" />
      <span>{label ? `${label} · PT` : "Hours · PT"}</span>
    </p>
  );
}
