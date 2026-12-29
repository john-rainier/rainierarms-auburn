"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { HeroScope } from "@/components/HeroScope";
import { DEFAULT_HERO_SLIDES } from "@/lib/hero-slides";

const SLIDE_MS = 5500;
const FADE_MS = 900;
const POINTER_HOLD_MS = 90;
const FOLLOW_IN_MS = 420;
const FOLLOW_OUT_MS = 520;
const MAX_PLANE_STEP_PX = 0.9;

export type HeroSlide = {
  src: string;
  alt: string;
  label: string;
  frame: string;
  kenBurns: string;
  objectPosition?: string;
};

type Plane = { x: number; y: number };

function lerp(current: number, target: number, amount: number) {
  return current + (target - current) * amount;
}

function padSlide(value: number) {
  return String(value).padStart(2, "0");
}

function subscribeReducedMotion(onStoreChange: () => void) {
  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  media.addEventListener("change", onStoreChange);
  return () => media.removeEventListener("change", onStoreChange);
}

function getReducedMotionSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getReducedMotionServerSnapshot() {
  return false;
}

function writePlaneTransform(node: HTMLElement | null, plane: Plane) {
  if (!node) return;
  const next = `translate3d(${plane.x.toFixed(2)}px, ${plane.y.toFixed(2)}px, 0)`;
  if (node.style.transform !== next) node.style.transform = next;
}

function smoothstep(value: number) {
  const t = Math.max(0, Math.min(1, value));
  return t * t * (3 - 2 * t);
}

function stepPlane(plane: Plane, targetX: number, targetY: number, ease: number, maxStep: number) {
  const nextX = lerp(plane.x, targetX, ease);
  const nextY = lerp(plane.y, targetY, ease);
  const dx = nextX - plane.x;
  const dy = nextY - plane.y;
  const dist = Math.hypot(dx, dy);
  if (dist <= maxStep || dist === 0) {
    plane.x = nextX;
    plane.y = nextY;
    return;
  }
  plane.x += (dx / dist) * maxStep;
  plane.y += (dy / dist) * maxStep;
}

export function HeroSlideshow({ slides = DEFAULT_HERO_SLIDES }: { slides?: readonly HeroSlide[] }) {
  const SLIDES = slides;
  const rootRef = useRef<HTMLDivElement>(null);
  const bgPlaneRef = useRef<HTMLDivElement>(null);
  const scopePlaneRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef({ x: 0, y: 0, active: false, lastMove: 0 });
  const planesRef = useRef({
    bg: { x: 0, y: 0 } satisfies Plane,
    scope: { x: 0, y: 0 } satisfies Plane,
  });
  const rafRef = useRef<number>(0);
  const reducedRef = useRef(false);
  const pausedRef = useRef(false);
  const visibleRef = useRef(true);
  const fadeTimerRef = useRef<number>(0);

  const [index, setIndex] = useState(0);
  const [outgoing, setOutgoing] = useState<number | null>(null);
  const [paused, setPaused] = useState(false);
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot,
  );

  const goTo = useCallback(
    (next: number) => {
      const resolved = (next + SLIDES.length) % SLIDES.length;
      if (resolved === index) return;
      setOutgoing(index);
      setIndex(resolved);
    },
    [index, SLIDES.length],
  );

  useEffect(() => {
    reducedRef.current = reducedMotion;
  }, [reducedMotion]);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    if (outgoing === null) return;
    window.clearTimeout(fadeTimerRef.current);
    fadeTimerRef.current = window.setTimeout(() => setOutgoing(null), FADE_MS);
    return () => window.clearTimeout(fadeTimerRef.current);
  }, [outgoing, index]);

  useEffect(() => {
    if (reducedMotion || paused) return;
    const timer = window.setTimeout(() => {
      setOutgoing(index);
      setIndex((current) => (current + 1) % SLIDES.length);
    }, SLIDE_MS);
    return () => window.clearTimeout(timer);
  }, [reducedMotion, paused, index, SLIDES.length]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    reducedRef.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const observer = new IntersectionObserver(
      ([entry]) => {
        visibleRef.current = Boolean(entry?.isIntersecting);
      },
      { threshold: 0.08 },
    );
    observer.observe(root);

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const rect = root.getBoundingClientRect();
      const inside =
        event.clientX >= rect.left &&
        event.clientX <= rect.right &&
        event.clientY >= rect.top &&
        event.clientY <= rect.bottom;
      if (!inside) {
        pointerRef.current.active = false;
        return;
      }
      const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1;
      pointerRef.current = {
        x: Math.max(-1, Math.min(1, nx)),
        y: Math.max(-1, Math.min(1, ny)),
        active: true,
        lastMove: performance.now(),
      };
    };

    const coarseQuery = window.matchMedia("(pointer: coarse)");
    const mobileQuery = window.matchMedia("(max-width: 767px)");
    let lastTick = performance.now();
    let motionCleared = false;
    let followBlend = 0;

    const clearMotion = () => {
      if (motionCleared) return;
      motionCleared = true;
      followBlend = 0;
      planesRef.current.bg = { x: 0, y: 0 };
      planesRef.current.scope = { x: 0, y: 0 };
      if (bgPlaneRef.current) bgPlaneRef.current.style.transform = "";
      if (scopePlaneRef.current) scopePlaneRef.current.style.transform = "";
    };

    const tick = (now: number) => {
      rafRef.current = window.requestAnimationFrame(tick);
      const dt = Math.min(48, Math.max(0, now - lastTick));
      lastTick = now;

      if (reducedRef.current || !visibleRef.current || mobileQuery.matches || coarseQuery.matches) {
        clearMotion();
        return;
      }
      motionCleared = false;

      const pointer = pointerRef.current;
      const wantsFollow = pointer.active && now - pointer.lastMove <= POINTER_HOLD_MS;
      followBlend = wantsFollow
        ? Math.min(1, followBlend + dt / FOLLOW_IN_MS)
        : Math.max(0, followBlend - dt / FOLLOW_OUT_MS);
      const follow = smoothstep(followBlend);
      const driftX = Math.sin(now / 4200) * 0.42 + Math.sin(now / 7100) * 0.18;
      const driftY = Math.cos(now / 5100) * 0.34 + Math.sin(now / 6300) * 0.16;
      const hold = pausedRef.current && followBlend === 0;
      const driftBgX = -driftX * 8;
      const driftBgY = -driftY * 8;
      const driftScopeX = driftX * 18;
      const driftScopeY = driftY * 18;
      const targetBgX = hold ? planesRef.current.bg.x : driftBgX + (-pointer.x * 8 - driftBgX) * follow;
      const targetBgY = hold ? planesRef.current.bg.y : driftBgY + (-pointer.y * 8 - driftBgY) * follow;
      const targetScopeX = hold ? planesRef.current.scope.x : driftScopeX + (pointer.x * 18 - driftScopeX) * follow;
      const targetScopeY = hold ? planesRef.current.scope.y : driftScopeY + (pointer.y * 18 - driftScopeY) * follow;
      // Ramp follow in from the current drift, then ease back out without resetting.
      const tau = 170 - 50 * follow;
      const ease = 1 - Math.exp(-dt / tau);

      const planes = planesRef.current;
      stepPlane(planes.bg, targetBgX, targetBgY, ease, MAX_PLANE_STEP_PX);
      stepPlane(planes.scope, targetScopeX, targetScopeY, ease, MAX_PLANE_STEP_PX);
      writePlaneTransform(bgPlaneRef.current, planes.bg);
      writePlaneTransform(scopePlaneRef.current, planes.scope);
    };

    const onPointerLeave = () => {
      pointerRef.current.active = false;
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    root.addEventListener("pointerleave", onPointerLeave);
    document.documentElement.addEventListener("mouseleave", onPointerLeave);
    rafRef.current = window.requestAnimationFrame(tick);

    return () => {
      observer.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      root.removeEventListener("pointerleave", onPointerLeave);
      document.documentElement.removeEventListener("mouseleave", onPointerLeave);
      window.cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const slide = SLIDES[index];
  const progressActive = !reducedMotion && !paused;
  return (
    <div
      ref={rootRef}
      className="hero-slideshow absolute inset-0"
      data-paused={paused ? "true" : "false"}
      data-reduced={reducedMotion ? "true" : "false"}
    >
      <div ref={bgPlaneRef} className="hero-plane hero-plane-bg">
        {SLIDES.map((item, slideIndex) => {
          const active = slideIndex === index;
          const leaving = slideIndex === outgoing;
          const zooming = !reducedMotion && (active || leaving);
          return (
            <div
              key={`${item.src}-${slideIndex}`}
              className={`hero-slide ${active ? "is-active" : ""} ${leaving ? "is-outgoing" : ""}`}
              aria-hidden={!active}
            >
              <div
                className={`hero-kenburns ${zooming ? item.kenBurns : ""}`}
                style={{ animationPlayState: paused ? "paused" : "running" }}
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 767px) 140vw, 130vw"
                  preload={slideIndex === 0}
                  fetchPriority={slideIndex === 0 ? "high" : "low"}
                  loading="eager"
                  decoding={slideIndex === 0 ? "sync" : "async"}
                  className={`object-cover ${item.frame}`}
                  style={item.objectPosition ? { objectPosition: item.objectPosition } : undefined}
                />
              </div>
            </div>
          );
        })}
      </div>

      <div className="hero-overlay-x absolute inset-0 bg-gradient-to-r from-graphite via-graphite/80 to-transparent" />
      <div className="hero-overlay-y absolute inset-0 bg-gradient-to-t from-graphite via-transparent to-graphite/20" />
      <div className="hero-lens-vignette pointer-events-none absolute inset-0" />
      <div className="hero-lens-sheen pointer-events-none absolute inset-0" />

      <div
        ref={scopePlaneRef}
        className="hero-plane hero-plane-scope pointer-events-none absolute z-10"
        aria-hidden="true"
      >
        <HeroScope />
      </div>

      <div className="hero-tracker">
        <p className="hero-tracker-label">{slide.label}</p>
        <div className="hero-progress" aria-hidden="true">
          {SLIDES.map((item, slideIndex) => {
            const state =
              slideIndex < index ? "is-complete" : slideIndex === index ? "is-active" : "";
            return (
              <span key={`${item.src}-progress-${slideIndex}`} className={`hero-progress-seg ${state}`}>
                {slideIndex === index ? (
                  <span
                    key={index}
                    className={`hero-progress-fill ${progressActive ? "is-running" : ""}`}
                  />
                ) : null}
              </span>
            );
          })}
        </div>
        <div className="hero-tracker-row">
          <div className="hero-tracker-dots" role="tablist" aria-label="Hero slides">
            {SLIDES.map((item, slideIndex) => {
              const active = slideIndex === index;
              return (
                <button
                  key={`${item.src}-${slideIndex}`}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={`Show slide ${slideIndex + 1}: ${item.label}`}
                  className={`hero-dot ${active ? "is-active" : ""}`}
                  onClick={() => goTo(slideIndex)}
                >
                  {active ? (
                    <>
                      <span className="hero-dot-ring" />
                      <span className="hero-dot-core" />
                    </>
                  ) : (
                    <span className="hero-dot-idle" />
                  )}
                </button>
              );
            })}
          </div>
          <p className="hero-tracker-count">
            {padSlide(index + 1)} / {padSlide(SLIDES.length)}
          </p>
          {reducedMotion ? null : (
            <button
              type="button"
              className="hero-tracker-toggle"
              aria-pressed={paused}
              onClick={() => setPaused((value) => !value)}
            >
              {paused ? "Play" : "Pause"}
            </button>
          )}
        </div>
      </div>

      <p className="sr-only" aria-live="polite">
        {slide.label}
      </p>
    </div>
  );
}
