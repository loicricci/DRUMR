"use client";

import { useEffect, useState } from "react";
import { Monitor, Moon, Sun } from "lucide-react";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

type Theme = "light" | "night" | "system";

const STORAGE_KEY = "drumr-theme";

const options: { value: Theme; label: string; Icon: typeof Sun }[] = [
  { value: "light", label: "Light", Icon: Sun },
  { value: "night", label: "Night", Icon: Moon },
  { value: "system", label: "System", Icon: Monitor },
];

function applyTheme(theme: Theme) {
  const root = document.documentElement;
  if (theme === "system") {
    root.removeAttribute("data-theme");
  } else {
    root.setAttribute("data-theme", theme);
  }
}

// Light / Night / System switch (UXD-01). The choice is saved in localStorage,
// never in a cookie (NFR-011). Icons in the header, text labels in the menu.
export function ThemeSwitch({ labels = false }: { labels?: boolean }) {
  const [theme, setTheme] = useState<Theme>("system");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "light" || saved === "night") setTheme(saved);
    } catch {
      // Storage is unavailable: stay on the system theme.
    }
  }, []);

  function onChange(value: string) {
    if (value !== "light" && value !== "night" && value !== "system") return;
    setTheme(value);
    applyTheme(value);
    try {
      if (value === "system") {
        window.localStorage.removeItem(STORAGE_KEY);
      } else {
        window.localStorage.setItem(STORAGE_KEY, value);
      }
    } catch {
      // The theme still applies for this page view.
    }
  }

  return (
    <ToggleGroup
      type="single"
      value={theme}
      onValueChange={onChange}
      aria-label="Theme"
    >
      {options.map(({ value, label, Icon }) => (
        <ToggleGroupItem
          key={value}
          value={value}
          aria-label={labels ? undefined : `${label} theme`}
          className={labels ? "h-9 px-4" : undefined}
        >
          {labels ? label : <Icon aria-hidden="true" />}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  );
}

// Runs before first paint so a saved theme never flashes.
export const themeInitScript = `(function(){try{var d=document.documentElement;var t=localStorage.getItem("${STORAGE_KEY}");if(t==="light"||t==="night")d.setAttribute("data-theme",t)}catch(e){}})()`;
