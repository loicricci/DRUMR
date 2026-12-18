"use client";

import { useEffect } from "react";

// Starts, pauses and replays the landing page's motion (005 M-01 to M-06). The
// motion itself is CSS (app/landing.css); it only runs under html.is-anim, which
// the layout sets before first paint unless the visitor asked for reduced motion.
export function LandingMotion() {
  useEffect(() => {
    const page = document.querySelector<HTMLElement>(".lp");
    if (!page) return;
    const anim = document.documentElement.classList.contains("is-anim");
    const hasObserver = "IntersectionObserver" in window;
    const observers: IntersectionObserver[] = [];

    // M-03 to M-06: each block's children arrive in turn, 80 ms apart, once.
    const blocks = Array.from(page.querySelectorAll<HTMLElement>("[data-lp-reveal]"));
    blocks.forEach((block) => {
      block.querySelectorAll<HTMLElement>(".lp-rv").forEach((element, index) => {
        element.style.setProperty("--i", String(index));
      });
    });
    if (anim && hasObserver) {
      const reveal = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("is-in");
            reveal.unobserve(entry.target);
          });
        },
        { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
      );
      blocks.forEach((block) => reveal.observe(block));
      observers.push(reveal);
    } else {
      blocks.forEach((block) => block.classList.add("is-in"));
    }

    // M-01: the hero run loops; it is paused while the hero is out of view.
    const run = page.querySelector<HTMLElement>(".lp-run");
    if (anim && hasObserver && run) {
      const pause = new IntersectionObserver((entries) => {
        entries.forEach((entry) => run.classList.toggle("is-paused", !entry.isIntersecting));
      });
      pause.observe(run);
      observers.push(pause);
    }

    // M-02: the board plays when it comes into view and resets when it has left,
    // so it plays again each time the visitor comes back to it.
    const board = page.querySelector<HTMLElement>(".lp-board");
    if (anim && hasObserver && board) {
      const replay = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) board.classList.add("is-play");
            else if (entry.intersectionRatio === 0) board.classList.remove("is-play");
          });
        },
        { threshold: [0, 0.35] }
      );
      replay.observe(board);
      observers.push(replay);
    } else {
      board?.classList.add("is-play");
    }

    // The board's dots: ideas with near scores stack in lanes so none hides
    // another, at the real width of the field.
    const field = page.querySelector<HTMLElement>(".lp-scale__field");
    function lanes() {
      if (!field) return;
      const dots = Array.from(field.querySelectorAll<HTMLElement>(".lp-dot"));
      if (dots.length === 0) return;
      const width = field.clientWidth;
      const size = parseFloat(getComputedStyle(dots[0]).width) || 16;
      const placed: { x: number; lane: number }[] = [];
      dots
        .map((dot) => ({ dot, x: Number(dot.dataset.x) * width }))
        .sort((a, b) => a.x - b.x)
        .forEach(({ dot, x }) => {
          let lane = 0;
          while (placed.some((other) => other.lane === lane && Math.abs(other.x - x) < size + 3)) lane++;
          placed.push({ x, lane });
          dot.style.setProperty("--lane", String(lane));
        });
    }
    lanes();
    window.addEventListener("resize", lanes);

    return () => {
      observers.forEach((observer) => observer.disconnect());
      window.removeEventListener("resize", lanes);
    };
  }, []);

  return null;
}
