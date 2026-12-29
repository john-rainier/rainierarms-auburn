"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  DIRECTIONS_URL,
  NAV_LINKS,
  STORE_HOURS,
  STORE_PHONE_DISPLAY,
  STORE_PHONE_TEL,
} from "@/lib/site-config";

export function Header({
  phoneDisplay = STORE_PHONE_DISPLAY,
  phoneTel = STORE_PHONE_TEL,
  hoursDisplay = STORE_HOURS.short,
}: {
  phoneDisplay?: string;
  phoneTel?: string;
  hoursDisplay?: string;
}) {
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);
  const [menuPath, setMenuPath] = useState(pathname);

  if (menuPath !== pathname) {
    setMenuPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    const node = headerRef.current;
    if (!node) return;

    const syncHeight = () => {
      document.documentElement.style.setProperty("--header-h", `${node.offsetHeight}px`);
    };

    syncHeight();
    const observer = new ResizeObserver(syncHeight);
    observer.observe(node);
    window.addEventListener("resize", syncHeight);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", syncHeight);
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("keydown", onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <header ref={headerRef} className="sticky top-0 z-50">
      <div className="border-b border-hairline bg-[#141618]/95 backdrop-blur-md">
        <div className="header-bar container-pad flex h-20 max-h-20 items-center justify-between gap-3 max-sm:gap-2 max-[374px]:gap-1.5">
          <Link href="/" className="flex min-h-11 min-w-0 items-center gap-2 max-sm:gap-1.5 sm:gap-3" onClick={() => setOpen(false)}>
            <Image
              src="/brand/rainier-arms-seattle-logo-white.png"
              alt="Rainier Arms Seattle"
              width={862}
              height={648}
              sizes="(max-width: 639px) 48px, 64px"
              priority
              loading="eager"
              fetchPriority="high"
              className="header-logo h-11 w-auto shrink-0 object-contain max-sm:h-9 sm:h-12"
            />
            <span className="min-w-0 leading-tight">
              <span className="block whitespace-nowrap font-display text-sm font-extrabold uppercase tracking-[0.16em] text-bone max-sm:text-[12px] max-sm:tracking-[0.06em] sm:text-base">
                Rainier Arms
              </span>
              <span className="mt-0.5 block whitespace-nowrap header-location font-mono text-[12px] leading-4 uppercase tracking-[0.16em] text-bone/80 max-sm:tracking-[0.04em]">
                Auburn, WA<span className="max-[359px]:hidden"> · HQ</span>
              </span>
            </span>
          </Link>
          <nav className="hidden items-center gap-3 min-[1280px]:flex min-[1280px]:gap-4" aria-label="Primary">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="whitespace-nowrap text-[13px] font-semibold uppercase tracking-[0.1em] text-bone hover:text-crimson"
              >
                {link.label}
              </Link>
            ))}
            <a className="btn btn-primary whitespace-nowrap" href={`tel:${phoneTel}`}>
              {phoneDisplay}
            </a>
          </nav>
          <div className="flex items-center gap-2 max-sm:gap-1.5 max-[374px]:gap-1 min-[1280px]:hidden">
            <a
              className="btn btn-primary min-h-11 min-w-11 px-3 max-sm:px-2.5"
              href={`tel:${phoneTel}`}
              aria-label={`Call ${phoneDisplay}`}
            >
              Call
            </a>
            <button
              type="button"
              className="btn btn-ghost min-h-12 min-w-12 max-sm:px-3"
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((value) => !value)}
            >
              {open ? "Close" : "Menu"}
            </button>
          </div>
        </div>
      </div>
      {open ? (
        <div
          id="mobile-nav"
          className="fixed inset-0 z-40 flex flex-col bg-[#141618] min-[1280px]:hidden"
        >
          <div className="header-bar container-pad flex h-20 items-center justify-between gap-3 border-b border-hairline max-sm:gap-2 max-[374px]:gap-1.5">
            <Link href="/" className="flex min-h-11 min-w-0 items-center gap-2 max-sm:gap-1.5" onClick={() => setOpen(false)}>
              <Image
                src="/brand/rainier-arms-seattle-logo-white.png"
                alt="Rainier Arms Seattle"
                width={862}
                height={648}
                sizes="48px"
                priority
                loading="eager"
                fetchPriority="high"
                className="header-logo h-11 w-auto shrink-0 object-contain max-sm:h-9"
              />
              <span className="min-w-0 leading-tight">
                <span className="block whitespace-nowrap font-display text-sm font-extrabold uppercase tracking-[0.16em] text-bone max-sm:text-[12px] max-sm:tracking-[0.06em]">
                  Rainier Arms
                </span>
                <span className="mt-0.5 block whitespace-nowrap header-location font-mono text-[12px] leading-4 uppercase tracking-[0.16em] text-bone/80 max-sm:tracking-[0.04em]">
                  Auburn, WA<span className="max-[359px]:hidden"> · HQ</span>
                </span>
              </span>
            </Link>
            <button
              type="button"
              className="btn btn-ghost min-h-12"
              aria-label="Close menu"
              onClick={() => setOpen(false)}
            >
              Close
            </button>
          </div>
          <nav className="container-pad flex min-h-0 flex-1 flex-col overflow-y-auto py-1" aria-label="Mobile">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="flex min-h-[48px] items-center border-b border-hairline font-display text-[0.95rem] font-extrabold uppercase tracking-[0.16em] text-bone"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/faq/"
              className="flex min-h-[48px] items-center border-b border-hairline font-display text-[0.95rem] font-extrabold uppercase tracking-[0.16em] text-bone"
              onClick={() => setOpen(false)}
            >
              FAQ
            </Link>
          </nav>
          <div className="container-pad border-t border-hairline py-3">
            <p className="mb-2 font-mono text-[13px] leading-[18px] uppercase tracking-[0.14em] text-steel">
              {hoursDisplay}
            </p>
            <a className="btn btn-primary w-full md:hidden" href={`tel:${phoneTel}`} onClick={() => setOpen(false)}>
              Call Storefront
            </a>
            <a
              className="btn btn-ghost mt-3 w-full"
              href={DIRECTIONS_URL}
              target="_blank"
              rel="noreferrer"
              onClick={() => setOpen(false)}
            >
              Get Directions
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}
