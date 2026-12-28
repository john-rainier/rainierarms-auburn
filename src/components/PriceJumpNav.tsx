"use client";

import { useEffect, useState } from "react";
import { GUNSMITHING_PRICE_GROUPS } from "@/lib/gunsmithing-prices";

export function PriceJumpNav() {
  const [activeId, setActiveId] = useState(GUNSMITHING_PRICE_GROUPS[0]?.id ?? "");

  useEffect(() => {
    const ids = GUNSMITHING_PRICE_GROUPS.map((group) => group.id);
    const nodes = ids
      .map((id) => document.getElementById(id))
      .filter((node): node is HTMLElement => Boolean(node));

    if (nodes.length === 0) return;

    const syncFromHash = () => {
      const hash = window.location.hash.replace("#", "");
      if (ids.includes(hash)) setActiveId(hash);
    };

    syncFromHash();

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActiveId(visible.target.id);
      },
      {
        rootMargin: "-30% 0px -55% 0px",
        threshold: [0.15, 0.35, 0.6],
      },
    );

    nodes.forEach((node) => observer.observe(node));
    window.addEventListener("hashchange", syncFromHash);

    return () => {
      observer.disconnect();
      window.removeEventListener("hashchange", syncFromHash);
    };
  }, []);

  return (
    <nav className="price-jump" aria-label="Price list categories">
      {GUNSMITHING_PRICE_GROUPS.map((group) => {
        const isActive = activeId === group.id;
        return (
          <a
            key={group.id}
            className={`price-jump-pill${isActive ? " is-active" : ""}`}
            href={`#${group.id}`}
            aria-current={isActive ? "true" : undefined}
            onClick={() => setActiveId(group.id)}
          >
            {group.title}
          </a>
        );
      })}
    </nav>
  );
}
