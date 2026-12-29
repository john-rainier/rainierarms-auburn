"use client";

import { useEffect, useState } from "react";
import { DIRECTIONS_URL, STORE_HOURS, STORE_PHONE_TEL } from "@/lib/site-config";

export function MobileQuickBar({
  phoneTel = STORE_PHONE_TEL,
  hoursLabel = STORE_HOURS.bar,
}: {
  phoneTel?: string;
  hoursLabel?: string;
}) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > Math.max(window.innerHeight * 0.72, 420));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <div className="mobile-quick-bar fixed inset-x-0 bottom-0 z-40 border-t border-hairline bg-[#141618]/95 backdrop-blur-md md:hidden">
      <div className="grid grid-cols-3">
        <a
          className="flex min-h-12 items-center justify-center font-mono text-[13px] leading-[18px] uppercase tracking-[0.14em] text-bone"
          href={`tel:${phoneTel}`}
        >
          Call
        </a>
        <a
          className="flex min-h-12 items-center justify-center border-x border-hairline font-mono text-[13px] leading-[18px] uppercase tracking-[0.14em] text-bone"
          href={DIRECTIONS_URL}
          target="_blank"
          rel="noreferrer"
        >
          Directions
        </a>
        <a
          className="flex min-h-12 items-center justify-center px-2 text-center font-mono text-[13px] leading-[18px] uppercase tracking-[0.1em] text-bone"
          href="/contact/"
        >
          Hours
          <span className="sr-only">{hoursLabel}</span>
        </a>
      </div>
    </div>
  );
}
