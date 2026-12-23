"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, RotateCcw } from "lucide-react";

const COUNT_DURATION = 700;

// Counts a number up to the value the server rendered, then puts that text back.
function countUp(element: HTMLElement) {
  const target = Number(element.dataset.runCount);
  if (!Number.isFinite(target)) return;
  const decimals = Number(element.dataset.decimals ?? 0);
  const final = element.dataset.final ?? element.textContent ?? "";
  element.dataset.final = final;
  const start = performance.now();

  function frame(now: number) {
    const progress = Math.min((now - start) / COUNT_DURATION, 1);
    // Ease out, so the last digits settle instead of snapping.
    const eased = 1 - Math.pow(1 - progress, 3);
    element.textContent = progress < 1 ? (target * eased).toFixed(decimals) : final;
    if (progress < 1) requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

// The control of the hero run (landing M-01). The run itself is CSS (app/landing.css)
// and plays once from first paint under html.is-anim. This adds what CSS cannot do:
// the score counting up, a pause while the hero is off screen, and one button that
// pauses the motion or plays the run again. It renders nothing without motion.
export function RunControl({
  target,
  pause,
  replay,
  className,
}: {
  /** id of the element that carries the run. */
  target: string;
  pause: string;
  replay: string;
  className?: string;
}) {
  const [state, setState] = useState<"off" | "playing" | "paused">("off");
  const root = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const element = document.getElementById(target);
    if (!element || !document.documentElement.classList.contains("is-anim")) return;
    root.current = element;
    setState("playing");

    // The score counts up at the moment its CSS entrance starts.
    function onStart(event: AnimationEvent) {
      if (event.animationName !== "lp-count-in") return;
      (event.target as HTMLElement)
        .querySelectorAll<HTMLElement>("[data-run-count]")
        .forEach(countUp);
    }
    element.addEventListener("animationstart", onStart);

    let observer: IntersectionObserver | undefined;
    if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) =>
          element.classList.toggle("is-offscreen", !entry.isIntersecting)
        );
      });
      observer.observe(element);
    }

    return () => {
      element.removeEventListener("animationstart", onStart);
      observer?.disconnect();
    };
  }, [target]);

  function toggle() {
    const element = root.current;
    if (!element) return;
    if (state === "playing") {
      element.classList.add("is-paused");
      setState("paused");
      return;
    }
    // Play again from the start: drop every animation, force a style pass, restore them.
    element.classList.remove("is-paused");
    element.classList.add("is-reset");
    void element.offsetWidth;
    element.classList.remove("is-reset");
    setState("playing");
  }

  if (state === "off") return null;
  const playing = state === "playing";
  return (
    <button type="button" onClick={toggle} className={className}>
      {playing ? (
        <Pause className="size-3" strokeWidth={2.4} aria-hidden="true" />
      ) : (
        <RotateCcw className="size-3" strokeWidth={2.4} aria-hidden="true" />
      )}
      {playing ? pause : replay}
    </button>
  );
}
