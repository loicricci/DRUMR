"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const COUNT_DURATION = 400;

function countUp(element: HTMLElement) {
  const target = Number(element.dataset.count);
  if (!Number.isFinite(target)) return;
  const decimals = Number(element.dataset.decimals ?? 0);
  const final = element.textContent ?? "";
  const start = performance.now();

  function frame(now: number) {
    const progress = Math.min((now - start) / COUNT_DURATION, 1);
    element.textContent =
      progress < 1 ? (target * progress).toFixed(decimals) : final;
    if (progress < 1) requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

function inViewport(element: HTMLElement) {
  const rect = element.getBoundingClientRect();
  return rect.top < window.innerHeight && rect.bottom > 0;
}

// Scroll-triggered motion (UXD-17 M1 and M3). Elements marked with data-reveal
// fade in once when 20 % in view, and numbers marked with data-count count up
// once. Content is only hidden after this observer is running (the
// "reveal-ready" class), so the page stays readable if scripts fail. Elements
// already on screen are never hidden. Nothing runs under reduced motion.
export function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !("IntersectionObserver" in window)) return;

    const pending = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-in)")
    ).filter((element) => {
      if (inViewport(element)) {
        element.classList.add("is-in");
        return false;
      }
      return true;
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const element = entry.target as HTMLElement;
          element.classList.add("is-in");
          element
            .querySelectorAll<HTMLElement>("[data-count]")
            .forEach(countUp);
          observer.unobserve(element);
        });
      },
      { threshold: 0.2 }
    );
    pending.forEach((element) => observer.observe(element));
    root.classList.add("reveal-ready");

    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
