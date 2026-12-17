import { useRouterState } from "@tanstack/react-router";
import { motion } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";

type LenisLike = { raf: (t: number) => void; scrollTo: (y: number, o?: object) => void; destroy: () => void };

/** Smooth wheel scrolling on desktop. Touch and reduced-motion keep native scroll. */
export function SmoothScroll() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const lenisRef = useRef<LenisLike | null>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    let raf = 0;
    let dead = false;
    void import("lenis").then(({ default: Lenis }) => {
      if (dead) return;
      const lenis = new Lenis({ lerp: 0.11, wheelMultiplier: 1 });
      lenisRef.current = lenis;
      const tick = (t: number) => {
        lenis.raf(t);
        raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    });
    return () => {
      dead = true;
      cancelAnimationFrame(raf);
      lenisRef.current?.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    lenisRef.current?.scrollTo(0, { immediate: true, force: true });
  }, [pathname]);

  return null;
}

/** A small ring that trails the mouse. The real cursor stays visible. */
export function CursorRing() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let x = -100;
    let y = -100;
    let tx = x;
    let ty = y;
    let scale = 1;
    let ts = 1;
    let raf = 0;
    const move = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      el.style.opacity = "1";
      const t = e.target as Element | null;
      ts = t?.closest("a,button,[role=button],[data-cursor]") ? 2.4 : 1;
    };
    const tick = () => {
      x += (tx - x) * 0.18;
      y += (ty - y) * 0.18;
      scale += (ts - scale) * 0.18;
      el.style.transform = `translate3d(${x}px,${y}px,0) translate(-50%,-50%) scale(${scale})`;
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener("pointermove", move, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("pointermove", move);
      cancelAnimationFrame(raf);
    };
  }, []);
  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed top-0 left-0 z-[80] size-7 rounded-full border border-cream opacity-0 mix-blend-difference"
    />
  );
}

/** Curtain wipe plus content rise whenever the page changes. */
export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const initialPath = useRef(pathname);
  const [navigated, setNavigated] = useState(false);
  useEffect(() => {
    if (pathname !== initialPath.current) setNavigated(true);
  }, [pathname]);
  const animate = navigated || pathname !== initialPath.current;

  return (
    <>
      {animate && (
        <motion.div
          key={`curtain-${pathname}`}
          aria-hidden
          className="pointer-events-none fixed inset-0 z-[60] flex items-end bg-voltage p-6 text-obsidian"
          initial={{ clipPath: "inset(0% 0% 0% 0%)" }}
          animate={{ clipPath: "inset(0% 0% 100% 0%)" }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1], delay: 0.05 }}
        >
          <span className="display text-[14vw]">{pathname === "/" ? "home" : pathname.slice(1)}</span>
        </motion.div>
      )}
      <motion.main
        key={pathname}
        initial={animate ? { opacity: 0, y: 24 } : false}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: animate ? 0.25 : 0 }}
      >
        {children}
      </motion.main>
    </>
  );
}
