"use client";

import { useRef, useState } from "react";
import { cn } from "@/lib/utils";

// The four steps of how-it-works (005 I-01): a vertical tab list. A click or the
// arrow keys select a step and open, in the file viewer, the file that step
// writes. The panes are stacked in one cell, so the viewer never changes height.
// Steps and panes are rendered on the server and passed in as nodes.
export function StepTabs({
  label,
  steps,
  panes,
  initial,
}: {
  label: string;
  steps: { lead?: boolean; body: React.ReactNode }[];
  panes: React.ReactNode[];
  /** Index of the step open on load. */
  initial: number;
}) {
  const [selected, setSelected] = useState(initial);
  // The opening motion plays only after the visitor picked a step.
  const [picked, setPicked] = useState(false);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const viewer = useRef<HTMLDivElement>(null);

  function select(index: number, focus: boolean) {
    setSelected(index);
    setPicked(true);
    if (focus) tabs.current[index]?.focus();
  }

  // On phones the viewer sits under the steps: bring the opened file into view.
  function showViewer() {
    const element = viewer.current;
    if (!element || window.innerWidth > 900) return;
    if (element.getBoundingClientRect().top > window.innerHeight * 0.6) {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      element.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "nearest" });
    }
  }

  function onKeyDown(event: React.KeyboardEvent, index: number) {
    const last = steps.length - 1;
    let next: number | null = null;
    if (event.key === "ArrowDown" || event.key === "ArrowRight") next = index === last ? 0 : index + 1;
    else if (event.key === "ArrowUp" || event.key === "ArrowLeft") next = index === 0 ? last : index - 1;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = last;
    if (next === null) return;
    event.preventDefault();
    select(next, true);
  }

  return (
    <div className="lp-how__grid">
      <ol className="lp-steps" role="tablist" aria-label={label} aria-orientation="vertical">
        {steps.map((step, index) => {
          const on = index === selected;
          return (
            <li
              key={index}
              role="presentation"
              className={cn("lp-steps__item lp-rv", step.lead && "lp-steps__item--lead")}
            >
              <button
                ref={(element) => {
                  tabs.current[index] = element;
                }}
                type="button"
                role="tab"
                id={`step-tab-${index + 1}`}
                aria-selected={on}
                aria-controls={`step-pane-${index + 1}`}
                tabIndex={on ? 0 : -1}
                className={cn("lp-stepbtn", step.lead && "lp-stepbtn--lead", on && "is-on")}
                onClick={() => {
                  select(index, false);
                  showViewer();
                }}
                onKeyDown={(event) => onKeyDown(event, index)}
              >
                <span className="lp-stepbtn__num" aria-hidden="true">
                  {index + 1}
                </span>
                <span className="lp-stepbtn__body">{step.body}</span>
              </button>
            </li>
          );
        })}
      </ol>

      <div ref={viewer} className="lp-viewer lp-rv on-dark">
        <div className="lp-viewer__panes">
          {panes.map((pane, index) => {
            const on = index === selected;
            return (
              <div
                key={index}
                role="tabpanel"
                id={`step-pane-${index + 1}`}
                aria-labelledby={`step-tab-${index + 1}`}
                tabIndex={on ? 0 : undefined}
                inert={!on}
                className={cn("lp-pane", on && "is-on", on && picked && "is-shown")}
              >
                {pane}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
